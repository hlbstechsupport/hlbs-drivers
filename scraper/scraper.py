import os
import time
import requests
from bs4 import BeautifulSoup
from urllib.parse import urljoin, urlparse, unquote
import mimetypes

START_URL = "https://hlbstech.com/"
DOMAIN = "hlbstech.com"
OUTPUT_DIR = "downloads"

# File extensions we care about
ASSET_EXTS = {'.pdf', '.jpg', '.jpeg', '.png', '.svg', '.gif', '.webp'}

def is_valid_url(url):
    parsed = urlparse(url)
    return parsed.netloc == DOMAIN or parsed.netloc == f"www.{DOMAIN}"

def get_folder_path(url):
    parsed = urlparse(url)
    path = parsed.path.strip('/')
    if not path:
        path = "home"
    # Replace problematic characters for folder names
    path = path.replace('/', '_').replace('\\', '_')
    return os.path.join(OUTPUT_DIR, path)

def get_filename_from_url(url, response=None):
    parsed = urlparse(url)
    filename = os.path.basename(unquote(parsed.path))
    if not filename:
        filename = "index.html"
    
    # Check if we should derive from content-disposition
    if response and 'content-disposition' in response.headers:
        cd = response.headers['content-disposition']
        if 'filename=' in cd:
            filename = cd.split('filename=')[1].strip('"\'')
            
    # Try appending extension if missing
    _, ext = os.path.splitext(filename)
    if not ext and response:
        content_type = response.headers.get('content-type', '').split(';')[0]
        ext = mimetypes.guess_extension(content_type)
        if ext:
            filename += ext
            
    return filename

def download_asset(url, folder):
    try:
        response = requests.get(url, stream=True, timeout=15)
        response.raise_for_status()
        
        filename = get_filename_from_url(url, response)
        filepath = os.path.join(folder, filename)
        
        if os.path.exists(filepath):
            return filepath # Already downloaded
            
        with open(filepath, 'wb') as f:
            for chunk in response.iter_content(chunk_size=8192):
                f.write(chunk)
        print(f"    Downloaded: {filename}")
        return filepath
    except Exception as e:
        print(f"    Failed to download {url}: {e}")
        return None

def is_asset_link(url):
    parsed = urlparse(url)
    path = parsed.path.lower()
    return any(path.endswith(ext) for ext in ASSET_EXTS)

def extract_links_and_assets(soup, page_url, folder):
    # Find all links
    new_pages = set()
    assets_to_download = set()
    
    # A tags (can be links to other pages or PDFs/images)
    for a in soup.find_all('a', href=True):
        href = a['href']
        full_url = urljoin(page_url, href)
        parsed = urlparse(full_url)
        
        # Strip fragments
        full_url = full_url.split('#')[0]
        
        # Only process HTTP/HTTPS links
        if not full_url.startswith('http'):
            continue
            
        if is_asset_link(full_url):
            assets_to_download.add(full_url)
        elif is_valid_url(full_url):
            new_pages.add(full_url)
            
    # Img tags
    for img in soup.find_all('img', src=True):
        src = img['src']
        full_url = urljoin(page_url, src)
        if full_url.startswith('http'):
            assets_to_download.add(full_url)
            
    # Other assets could be in link tags (e.g. logos)
    for link in soup.find_all('link', href=True):
        href = link['href']
        if 'icon' in link.get('rel', []) or 'shortcut icon' in link.get('rel', []):
            full_url = urljoin(page_url, href)
            if full_url.startswith('http'):
                assets_to_download.add(full_url)
                
    # SVGs might be inline, but if they are external source (e.g., object or embed or img)
    # They should be caught above. For inline SVGs, they are part of HTML.
    
    # Iframes (sometimes used for rendering PDFs)
    for iframe in soup.find_all('iframe', src=True):
        src = iframe['src']
        full_url = urljoin(page_url, src)
        if full_url.startswith('http') and is_asset_link(full_url):
            assets_to_download.add(full_url)
    
    # Download the assets found
    for asset_url in assets_to_download:
        download_asset(asset_url, folder)
        
    return new_pages

def scrape():
    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(OUTPUT_DIR)
        
    visited = set()
    queue = [START_URL]
    
    while queue:
        current_url = queue.pop(0)
        
        if current_url in visited:
            continue
            
        visited.add(current_url)
        print(f"Crawling: {current_url}")
        
        try:
            response = requests.get(current_url, timeout=15)
            response.raise_for_status()
            
            # If the current URL is actually a direct link to an asset, download it and move on
            if is_asset_link(current_url) or response.headers.get('content-type', '').startswith('application/pdf') or response.headers.get('content-type', '').startswith('image/'):
                folder = "direct_assets"
                full_folder_path = os.path.join(OUTPUT_DIR, folder)
                if not os.path.exists(full_folder_path):
                    os.makedirs(full_folder_path)
                download_asset(current_url, full_folder_path)
                continue
            
            # Create folder for this page
            folder = get_folder_path(current_url)
            if not os.path.exists(folder):
                os.makedirs(folder)
                
            soup = BeautifulSoup(response.text, 'html.parser')
            
            new_pages = extract_links_and_assets(soup, current_url, folder)
            
            for page in new_pages:
                if page not in visited and page not in queue:
                    queue.append(page)
                    
            # Avoid overwhelming the server
            time.sleep(1)
            
        except Exception as e:
            print(f"Error crawling {current_url}: {e}")

if __name__ == "__main__":
    scrape()
