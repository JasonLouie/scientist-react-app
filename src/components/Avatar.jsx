import { getImageUrl } from "../utils";

export default function Avatar({alt="No Alt", imageId="No image", width=70, height=70}) {
    return (
        <img
            className="avatar"
            src={getImageUrl(imageId)}
            alt={alt}
            width={width}
            height={height}
        />)
}