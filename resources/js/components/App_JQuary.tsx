import { useEffect, useRef, useState } from "react";

const jquery_data: React.FC = () => {
const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [searchBoxVisible, setSearchBoxVisible] = useState(false);
  const [userBoxVisible, setUserBoxVisible] = useState(false);
  const [cartBoxVisible, setCartBoxVisible] = useState(false);
  const [hoveredResources, setHoveredResources] = useState(false);
  const [hoveredBanner, setHoveredBanner] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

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

  // =================== Scroll Nav Show/Hide =====================
  useEffect(() => {
    let lastScrollTop = 0;

    const handleScroll = () => {
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
      if (currentScroll < lastScrollTop) {
        setNavHidden(false);
      } else {
        setNavHidden(true);
      }
      lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // =================== Toggle Functions =====================
  const toggleSearchbox = () => {
    setSearchBoxVisible(!searchBoxVisible);
  };

  const toggleUserBox = () => {
    setUserBoxVisible(!userBoxVisible);
  };

  const toggleCartBox = () => {
    setCartBoxVisible(!cartBoxVisible);
  };

}
export default jquery_data;