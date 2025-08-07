import Image from "next/image";
import Link from "next/link";

type BlogCardProps = {
  title: string;
  description: string;
  image: string;
  slug?: string;
};

const BlogCard = ({ title, description, image, slug }: BlogCardProps) => {
  return (
    <Link
      href={`/blogs/${slug || "#"}`}
      className="block bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition w-full"
    >
      <div className="relative w-full h-64 bg-white">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover"
        />
      </div>
      <div className="p-3">
        <h3 className="text-lg font-bold font-body mb-2">{title}</h3>
        <p className="text-sm text-black line-clamp-3 text-justify">{description}</p>
      </div>
    </Link>
  );
};

export default BlogCard;
