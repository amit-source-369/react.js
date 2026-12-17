const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY
const GRIPHY_KEY = import.meta.env.VITE_GIPHY_API_KEY


export async function fetchPhotos(query, page=1, per_page=20) {
  const res = await fetch(`https://api.unsplash.com/search/photos?query=${query}&page=${page}&per_page=${per_page}`, {
    headers:{Authorization: `Client-ID ${UNSPLASH_KEY}`}    
  })
  const data = await res.json()
  return data.results
  
}

export const fetchVideos = async (query, page=1, per_page=20) => {
    const res = await fetch(`https://api.pexels.com/v1/videos/search?query=${query}&page=${page}&per_page=${per_page}`, {
    headers:{Authorization: `Client-ID ${PEXELS_KEY}`}    
  })
  const data = await res.json()
  return data.videos
}

export const fetchGif = async (query, page=1, per_page=20) => {
    const res = await fetch(`https://api.giphy.com/v1/gifs/search?api_key=${GRIPHY_KEY}&q=${query}&limit=${per_page}&offset=${(page-1)*per_page}`)   

  const data = await res.json()
  return data.data
}