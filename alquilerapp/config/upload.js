import { v2 as cloudinary } from 'cloudinary';

export const upload = async (file) => {

    // Configuration
    cloudinary.config({ 
        cloud_name: 'dto0ph3uu', 
        api_key: '254547986833538', 
        api_secret: 'ykc7JKQlEDCXqHpe7Y5bTgH6yEA' // Click 'View API Keys' above to copy your API secret
    });
    
    // Upload an image
     const uploadResult = await cloudinary.uploader
       .upload(
           'https://scontent.fuio5-1.fna.fbcdn.net/v/t39.30808-1/323447803_1318691935588224_5639483227445148811_n.jpg?stp=dst-jpg_s200x200_tt6&_nc_cat=111&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeFMzBeQlstzTrbQ01NNEZQzOq-xu7mW9wE6r7G7uZb3AYRFlnD9uCdOCj28nRXaVwsCShN-ADtRYcuw1JYZmAZV&_nc_ohc=zhcW0fN8JfUQ7kNvgHLp_5j&_nc_oc=Adjp_jwBXjjYlC2kVEoC-gGgXPZXP2cAkR3oZutEypAyXF-FW0zfc087U8hIgsyemJY&_nc_zt=24&_nc_ht=scontent.fuio5-1.fna&_nc_gid=AEUmjnx8ZqUu7fsSyqVubEY&oh=00_AYDSsOAENaE0zd2CmZFCJsSAo2y7YbB5vkOR9_cX58-kYQ&oe=67A69D1F', {
               public_id: 'Leonel25',
           }
       )
       .catch((error) => {
           console.log(error);
       });
    
    console.log(uploadResult);

    
    // Optimize delivery by resizing and applying auto-format and auto-quality
    const optimizeUrl = cloudinary.url('Leonel', {
        fetch_format: 'auto',
        quality: 'auto'
    });
    
    console.log(optimizeUrl);
    
    // Transform the image: auto-crop to square aspect_ratio
    const autoCropUrl = cloudinary.url('Leonel', {
        crop: 'auto',
        gravity: 'auto',
        width: 500,
        height: 500,
    });
    
    console.log(autoCropUrl);   
    return uploadResult;
}