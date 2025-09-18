import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'

const NewsBoard = ({category}) => {

  const [articles, setArticles] = useState([])

  useEffect(() => {
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_NEWS_API_KEY}`;

    fetch(url).then(res =>res.json())
    .then(data =>
      setArticles(data.articles))
  }, [category])

  return (
    <div className='text-center'>
    <h2 className='text-center py-2 my-2'>Latest <span className='badge bg-danger'>News</span></h2>
    {
       articles.map((news, index) => {
        return <NewsItem key={index} title={news?.title} description={news?.description} src={news?.urlToImage} url={news?.url}/>
       })
    }

    </div>
  )
}

export default NewsBoard
