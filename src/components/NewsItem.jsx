import React from 'react'

const NewsItem = ({ title, description, src, url }) => {


  return (
    <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2" style={{ width: "18rem"}}>
      <img src={ src || "https://imgs.search.brave.com/AL7DQntG_OwbbK4are6DbMQNlv4nP9TLifoN7-1RUx0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9jcmVhdGl2ZS1i/bHVlLW5ld3MtYmFj/a2Ryb3BfNjcwMTQ3/LTQ3NzU5LmpwZz9z/ZW10PWFpc19pbmNv/bWluZyZ3PTc0MCZx/PTgw"} style={{ width: "100%" }} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title">{title.slice(0,50)}</h5>
        <p className="card-text">{description ? description.slice(0, 90)+ "..." : "no description"}</p>
        <a href={url} target='_blank' className="btn btn-primary">Read More</a>
      </div>
    </div>
  )
}

export default NewsItem
