import React from 'react'
import { fetchGif, fetchPhotos, fetchVideos } from './api/mediaAPI'
import Searchbar from './components/SearchBar'  
import Tabs from './components/Tabs'

const App = () => {

  return (
    <div className='h-screen text-white w-full bg-gray-950'>
      <Searchbar />
      <Tabs />
      <button className='bg-green-400 px-4 py-2 m-5' onClick={() => {fetchPhotos('cat')}}>Get Photos</button>
      <button className='bg-green-400 px-4 py-2 m-5' onClick={() => {fetchVideos('cat')}}>Get Videos</button>
      <button className='bg-green-400 px-4 py-2 m-5' onClick={() => {fetchGif('cat')}}>Get GIF</button>
    </div>
  )
}

export default App
