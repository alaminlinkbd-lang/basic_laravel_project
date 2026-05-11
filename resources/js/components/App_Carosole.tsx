// components/App_Carosole.tsx
import { Link, useForm } from "@inertiajs/react";
import React, { useEffect, useRef, useState }  from "react";


interface Product {
  id: number;
  title: string;
  description: string;
  category_id: number;
  price: number;
  rating: number;
  user_id: number;
  img1?: string | null;
}

interface Category {
  id:number;
  name: string;
}
interface CarouselProps {
  products: {data:Product[]};
  category: Category[];
  searchTerm?: string;
  selectedCategory?: string;
}

const Carousel: React.FC <CarouselProps>= ({ products,category,searchTerm = '', selectedCategory = '' }) => {
  //  search And Category
const form = useForm({
    search_form: searchTerm,
    category_id: selectedCategory,
  });

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    form.setData("category_id", e.target.value);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    form.setData("search_form", e.target.value);
  };
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // ⛔ stop default reload
    form.get("/searchcatView"); // ✅ go to results page
  };
  
    
   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
   const carouselTrackRef = useRef<HTMLDivElement>(null);
   const carouselContainerRef = useRef<HTMLDivElement>(null);
 
   useEffect(() => {
     const track = carouselTrackRef.current;
     const container = carouselContainerRef.current;
 
     if (!track || !container) return; // early exit if refs are not ready
 
     const itemWidth = 300; // Fixed width
     const itemMargin = 20;
 
     // Clone first 5 items for infinite loop effect
     const firstFew = Array.from(track.children).slice(0, 5);
     firstFew.forEach((item) => {
       const clone = item.cloneNode(true);
       track.appendChild(clone);
     });
 
     let visibleItems = Math.floor((container.offsetWidth + itemMargin) / (itemWidth + itemMargin));
     const totalItems = track.children.length - 5; // Exclude cloned ones
     let currentIndex = 0;
     let slideInterval: NodeJS.Timeout;
 
     const slide = () => {
       currentIndex++;
       const maxIndex = totalItems;
 
       track.style.transition = 'transform 1s ease';
       track.style.transform = `translateX(-${currentIndex * (itemWidth + itemMargin)}px)`;
 
       if (currentIndex === maxIndex) {
         setTimeout(() => {
           track.style.transition = 'none';
           track.style.transform = 'translateX(0)';
           currentIndex = 0;
         }, 1000);
       }
     };
 
     const handleResize = () => {
       visibleItems = Math.floor((container.offsetWidth + itemMargin) / (itemWidth + itemMargin));
       currentIndex = 0;
       track.style.transition = 'none';
       track.style.transform = 'translateX(0)';
       clearInterval(slideInterval);
       slideInterval = setInterval(slide, 5000);
     };
 
     slideInterval = setInterval(slide, 5000);
     window.addEventListener('resize', handleResize);
 
     return () => {
       clearInterval(slideInterval);
       window.removeEventListener('resize', handleResize);
     };
   }, []);
 
   // =================== Responsive Handling =====================
   useEffect(() => {
     const handleResize = () => {
       setIsMobile(window.innerWidth <= 768);
     };
 
     window.addEventListener('resize', handleResize);
     return () => window.removeEventListener('resize', handleResize);
   }, []);
 

  return (
    <div className="container-fluid search_container_box">
        <div className="row">
          <div className="col-md-12">
            <div className="category_search_box">
              <h1 className="category_heading_00">
                The Largest Platform of Graphic Resources in Bangladesh
              </h1>
              <div className="category_00_box">
                <select
                  className="form-select form-select-lg search_select_box000"
                  name="category_id"
                  id="category_id"
                  value={form.data.category_id}
                  onChange={handleCategoryChange}
                >
                  <option selected>Select Category</option>
                  {category.map((cat, i) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.name}
                        </option>
                      ))}
                        </select>
                <input 
                
                    value={form.data.search_form}
                    onChange={handleSearchChange}
                type="text" className="input_box_text00" 
                              placeholder="Search Your Item" />
                <i onClick={handleSearchSubmit} className="fa fa-search search_icon00" aria-hidden="true"></i>
              </div>
            </div>
            <div className="category_box_list0003">
              <div className="caro_box_00_carousel-container" ref={carouselContainerRef}>
                <div className="caro_box_00_carousel-track" ref={carouselTrackRef}>
                  {products.data.map((src, i) => (
                    <Link href={`/product_view/${src.id}`} key={i}>
                      <div className={`caro_box_00_carousel-item caro_box_00_${i + 1}`}>
                       <img className="caro_img000" src={`/storage/${src.img1}`} alt="" />
                      </div>
                    </Link> 
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

export default Carousel;
