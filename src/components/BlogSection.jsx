import React from "react";
import SectionHeader from "./SectionHeader";
import { useTheme } from "../contexts/ThemeContextDefinition";
import { FaArrowRight } from "react-icons/fa";
import { blogData } from "../data/blog";

const BlogSection = () => {
  const { darkMode } = useTheme();
  const { posts, viewAllLink } = blogData;

  return (
    <section 
      id="blog" 
      className={`py-20 transition-colors duration-300 ${
        darkMode
          ? 'bg-gradient-to-br from-gray-100 to-gray-200'
          : 'bg-gradient-to-br from-[#121B30] to-[#0F172A]'
      }`}
    >
      <div className="container mx-auto px-4">
        <SectionHeader text="My Blogs" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {posts.map((post) => (
            <article 
              key={post.id} 
              className={`rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 ${
                darkMode 
                ? 'bg-white border border-gray-200' 
                : 'bg-gray-900 border border-gray-700'
              }`}
            >
              <div className="relative overflow-hidden" style={{ height: '220px' }}>
                <img 
                  src={post.image || "/placeholder.jpg"} 
                  alt={`Blog post: ${post.title}`}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute top-4 right-4 bg-[#FEC544] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <div className={`flex items-center text-sm mb-2 ${
                  darkMode ? 'text-gray-500' : 'text-gray-400'
                }`}>
                  <span>{post.date}</span>
                  <span className="mx-2">•</span>
                  <span>By {post.author}</span>
                </div>
                
                <h3 className={`text-xl font-bold mb-3 hover:text-[#FEC544] transition-colors ${
                  darkMode ? 'text-gray-800' : 'text-white'
                }`}>
                  <a href={post.link}>{post.title}</a>
                </h3>
                
                <p className={`mb-4 ${
                  darkMode ? 'text-gray-600' : 'text-gray-300'
                }`}>
                  {post.excerpt}
                </p>
                
                <a 
                  href={post.link} 
                  className="inline-flex items-center text-[#FEC544] hover:text-yellow-600 transition-colors"
                >
                  Read More
                  <FaArrowRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <a 
            href={viewAllLink}
            className="inline-block bg-transparent border-2 border-[#FEC544] text-[#FEC544] hover:bg-[#FEC544] hover:text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-300"
          >
            View All Posts
          </a>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;