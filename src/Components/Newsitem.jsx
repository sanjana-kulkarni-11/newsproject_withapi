import image from '../assets/image.png'
const Newsitem = ({ title, description, src, url }) => {
    return (
        <div className="card bg-dark text-light mb-3 d-inline-block my-3 mx-3 px-2 py-2" style={{ maxWidth: "345px" }}>
            <img src={src?src:image} style={{ height: "200px", width: "330 px" }} className="card-img-top" alt="..." />
            <div className="card-body">
                <h5 className="card-title">{title.slice(0, 50)}</h5>
                <p className="card-text">{description ? description.slice(0, 90) : "Lorem, ipsum dolor sit amet consectetur adipisicing elit. Non vitae at incidunt aliquid ratione, vel dolor eaque quibusdam optio ea modi, molestias mollitia? Sunt, explicabo"}</p>
                <a href={url} className="btn btn-primary">Read More</a>
            </div>
        </div>
    )
}
export default Newsitem  