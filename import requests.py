import requests
import os
from urllib.parse import urlparse

def main(event):
    def upload_file_from_hubspot_url(file_url, access_token, folder_id, firstname, lastname):
        """
        Downloads a file from a HubSpot URL and re-uploads it using the Files API.
        Returns both file_id and file_url for later use.
        """
        
        # 1. Download the file
        try:
            response = requests.get(file_url)
            response.raise_for_status()
            
            # Extract file name from the URL
            parsed_url = urlparse(file_url)
            filename = parsed_url.path.split('/')[-1].split('?')[0]
            
            # Get file name from URL
            if len(filename) > 10:
                filename = f"Terms & Conditions - {firstname} {lastname}"
            
        except requests.exceptions.RequestException as e:
            print(f"Error descargando archivo: {e}")
            return None, None
        
        # 2. Upload to HubSpot Files API
        files = {
            'file': (filename, response.content, 'application/pdf')
        }
        
        data = {
            'options': '{"access": "PUBLIC_INDEXABLE", "overwrite": false}',
            'fileName': filename+".pdf",
            'folderId': folder_id
        }
        
        headers = {
            'Authorization': f'Bearer {access_token}'
        }
        
        try:
            upload_response = requests.post(
                'https://api.hubapi.com/files/v3/files',
                files=files,
                data=data,
                headers=headers
            )
            upload_response.raise_for_status()
            
            result = upload_response.json()
            print(f"Archivo subido exitosamente!")
            print(f"ID: {result['id']}")
            print(f"URL: {result['url']}")
            print(f"Nombre: {result['name']}")
            
            # Return both file_id and file_url
            return result['id'], result['url']
            
        except requests.exceptions.RequestException as e:
            print(f"Error subiendo archivo: {e}")
            if hasattr(e.response, 'text'):
                print(f"Respuesta del servidor: {e.response.text}")
            return None, None
    
    # Using
    firstname = event.get('inputFields').get('firstname')
    lastname = event.get('inputFields').get('lastname')
    file_url = event.get('inputFields').get('payment_pdf_public_url')
    access_token = os.getenv('Quote_Automatically')
    folder_id = "249715179716"
    
    file_id, uploaded_file_url = upload_file_from_hubspot_url(file_url, access_token, folder_id, firstname, lastname)
    
    if file_id and uploaded_file_url:
        print(f"File ID obtained: {file_id}")
        print(f"File URL obtained: {uploaded_file_url}")
        
        return {
            "outputFields": {
                "file_id": file_id,
                "file_url": uploaded_file_url
            }
        }
    else:
        print("Error: The file_id and file_url could not be obtained")
        return {
            "outputFields": {
                "file_id": None,
                "file_url": None
            }
        }