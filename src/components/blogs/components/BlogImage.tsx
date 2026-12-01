import React from 'react';
import './BlogComponents.css';

interface BlogImageProps {
  src: string;
  alt: string;
  width?: string;
}

export const BlogImage: React.FC<BlogImageProps> = ({ src, alt, width }) => {
  return (
    <div className="blog-image-container">
      <div
        className="blog-image-wrapper blog-image-single"
        style={{ width: width || '100%' }}
      >
        <img
          src={src}
          alt={alt}
          className="blog-image"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};

interface BlogImagesProps {
  images: { src: string; alt: string }[];
}

export const BlogImages: React.FC<BlogImagesProps> = ({ images }) => {
  return (
    <div className="blog-image-container">
      {images.map((image, index) => (
        <div key={index} className="blog-image-wrapper blog-image-multiple">
          <img
            src={image.src}
            alt={image.alt}
            className="blog-image"
            loading="lazy"
            decoding="async"
          />
        </div>
      ))}
    </div>
  );
};

interface BlogEmojiProps {
  src: string;
  alt: string;
  size?: 'small' | 'medium' | 'large';
}

export const BlogEmoji: React.FC<BlogEmojiProps> = ({
  src,
  alt,
  size = 'medium',
}) => {
  return (
    <img src={src} alt={alt} className={`blog-emoji blog-emoji-${size}`} />
  );
};
