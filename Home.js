import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa6";
import { useRef } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

const popularSearchedImages = [
  "/Image/bridal-wear.AVIF",
  "/Image/mua.AVIF",
  "/Image/photography.AVIF",
  "/Image/cards.AVIF",
  "/Image/caterers.AVIF",
  "/Image/groom-wear.AVIF",
  "/Image/mehndi.AVIF",
  "/Image/decorators.AVIF",
];

function Home() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  // TOP OF COMPONENT
  const rwPrevRef = useRef(null);
  const rwNextRef = useRef(null);

  const gwPrevRef = useRef(null);
  const gwNextRef = useRef(null);

  const fvPrevRef = useRef(null);
  const fvNextRef = useRef(null);

  const lbPrevRef = useRef(null);
  const lbNextRef = useRef(null);

  return (
    <>
      {/* ---Top - Strip--- */}
      <div className="top-strip">
        <div className="left-text">
          <span>India's Favourite Wedding Planning Platform</span>
          <select className="city-select">
            <option>All Cities</option>
          </select>
        </div>

        <div className="right-buttons">
          <button className="review-btn">📝 Write a Review</button>
          <button className="app-btn">📲Download App </button>
        </div>
      </div>

      {/* ---Start Navbar section--- */}
      <div className="navbar">
        <div className="logo">
          <img src="/Image/logo.PNG" alt="logo" />
        </div>

        <div className="menu">
          <a>Venues</a>
          <a>Vendors</a>
          <a>Photos</a>
          <a>Real Weddings</a>
          <a>Blog</a>
          <a>E-Invites</a>
          <a>Genie</a>
        </div>

        <div className="nav-right">
          <button className="icon-btn">🔍</button>
          <button className="login-btn">Log In</button>
        </div>
      </div>

      {/* ---Start Hero-Section --- */}
      <div className="hero">
        <img
          className="hero-img"
          src="/Image/hero_image.WEBP"
          alt="wedding-banner"
        />

        <div className="hero-content">
          <h1>Your Wedding, Your Way</h1>
          <p>Find the best wedding vendors with thousands of trusted reviews</p>

          <div className="search-box">
            <select>
              <option>Select Vendor Type</option>
            </select>

            <select>
              <option>Select City</option>
            </select>

            <button className="get-started">Get Started</button>
          </div>

          <p className="popular">
            <strong>popular Searches:</strong>Wedding Photographers in India |
            Bridal Makeup Artists in India | Wedding Venues in India
          </p>
        </div>
      </div>

      {/* -------------------------------
          POPULAR VENUE SWIPER SECTION
      -------------------------------- */}
      <div className="venue-section">
        <h2 className="section-title">Popular Venue Searches</h2>

        {/* Left Arrow */}
        <div className="venue-prev arrow-btn">
          <FaAngleLeft size={22} color="#000" />
        </div>

        <div className="venue-next arrow-btn">
          <FaAngleRight size={22} color="#000" />
        </div>

        <Swiper
          slidesPerView={3}
          spaceBetween={20}
          loop={false}
          navigation={{
            nextEl: ".venue-next",
            prevEl: ".venue-prev",
          }}
          modules={[Navigation]}
          className="venue-swiper"
        >
          {/* -------- SLIDES -------- */}
          {/* SLIDE 1 */}

          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/country-club.AVIF" className="venue-pic" />
              <div className="venue-info">
                <h3 className="venue-name">4 Star & Above Wedding ...</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune <br />{" "}
                  <span className="more">More</span>
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 2 */}

          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/banquet-halls.AVIF" className="venue-pic" />
              <div className="venue-info">
                <h3 className="venue-name">Banquet Halls</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune <br />{" "}
                  <span className="more">More</span>
                </p>
              </div>
            </div>
          </SwiperSlide>

          {/* SLIDE 3 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/destination.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 4 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/heritage.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 5 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/hotel.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 6 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/kalyan_mandapam.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 7 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/lawn-farm-house.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 8 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/party_lounge.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 9 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/resorts.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 10 */}
          <SwiperSlide>
            <div className="venue-box">
              <img
                src="/Image/small_function_halls.AVIF"
                className="venue-pic"
              />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 11 */}
          <SwiperSlide>
            <div className="venue-box">
              <img src="/Image/venue-with-rooms.AVIF" className="venue-pic" />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
          {/* SLIDE 12 */}
          <SwiperSlide>
            <div className="venue-box">
              <img
                src="/Image/4-star-above-hotels.AVIF"
                className="venue-pic"
              />

              <div className="venue-info">
                <h3 className="venue-name">Marriage Garden / Lawns</h3>
                <p className="venue-city">
                  Mumbai | Bangalore | Pune | <br />
                </p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>

      {/* ---Popular Searches- */}

      <div className="popular-searched-section">
        <h2 className="section-title">Popular Searched</h2>

        {/* Left Arrow */}
        <div ref={prevRef} className="popular-prev arrow-btn">
          <FaAngleLeft size={22} />
        </div>

        {/* Right Arrow */}
        <div ref={nextRef} className="popular-next arrow-btn">
          <FaAngleRight size={22} />
        </div>

        <Swiper
          slidesPerView={5}
          spaceBetween={20}
          loop={false}
          modules={[Navigation]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          className="popular-swiper"
        >
          {popularSearchedImages.map((img, index) => {
            // Labels for each image
            const labels = [
              "Bridal Wear",
              "MUA",
              "Photography",
              "Cards",
              "Caterers",
              "Groom Wear",
              "Mehndi",
              "Decorators",
            ];
            return (
              <SwiperSlide key={index}>
                <div className="image-card">
                  <img src={img} alt={`popular ${index}`} />
                  <p className="image-label">{labels[index]}</p>{" "}
                  {/* Label added */}
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* ---Wedding Categories--- */}

      <div className="wedding-section">
        <div className="wedding-header">
          <h2>Wedding Categories</h2>
          <p className="view-all">View all Categories ❯</p>
        </div>

        <div className="wedding-grid">
          {/* 1 - Venues */}
          <div className="wedding-card" style={{ backgroundColor: "#E4E9FF" }}>
            <div className="wedding-text">
              <h3>Venues ˅</h3>
              <p>Banquet Halls, Marriage Garden / Lawn…</p>
            </div>
            <div className="wedding-image-wrapper">
              <img src="/Image/venues.AVIF" alt="Venues" />
            </div>
          </div>

          {/* 2 - Photographers */}
          <div className="wedding-card" style={{ backgroundColor: "#F8D8C3" }}>
            <div className="wedding-text">
              <h3>Photographers ˅</h3>
              <p>Photographers</p>
            </div>
            <div className="wedding-image-wrapper">
              <img src="/Image/photographers.AVIF" alt="Photographers" />
            </div>
          </div>

          {/* 3 - Makeup */}
          <div className="wedding-card" style={{ backgroundColor: "#E6BAB6" }}>
            <div className="wedding-text">
              <h3>Makeup ˅</h3>
              <p>Bridal Makeup Artists, Family Makeup</p>
            </div>
            <div className="wedding-image-wrapper">
              <img src="/Image/makeup.AVIF" alt="Makeup" />
            </div>
          </div>

          {/* 4 - Planning & Decor */}
          <div className="wedding-card" style={{ backgroundColor: "#FFC4A1" }}>
            <div className="wedding-text">
              <h3>Planning & Decor ˅</h3>
              <p>Wedding Planners, Decorators</p>
            </div>
            <div className="wedding-image-wrapper">
              <img src="/Image/planning-decor.AVIF" alt="Decor" />
            </div>
          </div>

          {/* 5 - Virtual Planning */}
          <div className="wedding-card" style={{ backgroundColor: "#F6D9C3" }}>
            <div className="wedding-text">
              <h3>Virtual Planning ˅</h3>
              <p>Virtual planning</p>
            </div>
            <div className="wedding-image-wrapper">
              <img
                src="/Image/VirtualPlanningService.AVIF"
                alt="Virtual Planning"
              />
            </div>
          </div>

          {/* 6 - Mehndi */}
          <div className="wedding-card" style={{ backgroundColor: "#DCCBB2" }}>
            <div className="wedding-text">
              <h3>Mehndi ˅</h3>
              <p>Mehendi Artists</p>
            </div>
            <div className="wedding-image-wrapper">
              <img src="/Image/mehendi-artists.AVIF" alt="Mehndi" />
            </div>
          </div>
        </div>
      </div>

      {/* WMG Inhouse services code */}

      <div className="inhouse-section">
        <h2 className="inhouse-title">WMG Inhouse Services</h2>

        <div className="inhouse-grid">
          {/* Card 1 */}
          <div className="inhouse-card">
            <div className="inhouse-img-wrap">
              <img src="/Image/wedsta_dweb.AVIF" alt="Wedsta" />
            </div>
            <h3>Wedsta</h3>
            <p>WMG At Home, Family Makeup Services</p>
            <button className="know-more-btn">Know More</button>
          </div>

          {/* Card 2 */}
          <div className="inhouse-card">
            <div className="inhouse-img-wrap">
              <img src="/Image/genie_dweb.AVIF" alt="Genie" />
            </div>
            <h3>Genie Services</h3>
            <p>Plan your dream wedding in your budget</p>
            <button className="know-more-btn">Know More</button>
          </div>

          {/* Card 3 (full width like screenshot) */}
          <div className="inhouse-card full-width-card">
            <div className="inhouse-img-wrap">
              <img src="/Image/venue_dweb.AVIF" alt="Wedding Decor" />
            </div>
            <h3>Wedding Decor</h3>
            <p>Best Price Guaranteed </p>
            <button className="know-more-btn">Know More</button>
          </div>
        </div>
      </div>

      {/* Downloade The WedMeGood Mobile App section */}

      <div className="download-app-section">
        <div className="download-left">
          <h2>Download The WedMeGood Mobile App Today!</h2>

          <div className="download-features">
            <span>💡 Save Wedding Ideas</span>
            <span>❤️ Shortlist Vendors</span>
            <span>👜 Get Free Wedding Checklist</span>
          </div>

          <p className="download-text">
            You will receive an <b>SMS</b> with a link to download the App
          </p>

          <div className="phone-input-box">
            <span className="flag">🇮🇳</span>
            <input type="text" placeholder="+91" className="phone-input" />
          </div>

          <button className="download-btn">Download the App</button>

          <div className="store-icons">
            <img src="/Image/apple.png" alt="apple" />
            <img src="/Image/android_546071.PNG" alt="android" />
          </div>
        </div>

        <div className="download-right">
          <img
            src="/Image/download_app.AVIF"
            alt="mobile-app"
            className="mobile-img"
          />
        </div>
      </div>

      {/* Real Wedding Stories  Section*/}

      <div className="real-wedding-section">
        <h2 className="wedding-title">Real Wedding Stories</h2>

        {/* LEFT ARROW */}
        <div
          className="wedding-prev arrow-btn"
          ref={(el) => (rwPrevRef.current = el)}
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <FaAngleLeft size={22} />
        </div>

        {/* RIGHT ARROW */}
        <div
          className="wedding-next arrow-btn"
          ref={(el) => (rwNextRef.current = el)}
        >
          <FaAngleRight size={22} />
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          navigation={{
            prevEl: rwPrevRef.current,
            nextEl: rwNextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = rwPrevRef.current;
            swiper.params.navigation.nextEl = rwNextRef.current;
          }}
          onInit={(swiper) => {
            swiper.navigation.init();
            swiper.navigation.update();

            if (swiper.slides.length <= swiper.params.slidesPerView) {
              rwNextRef.current.style.opacity = 0;
              rwNextRef.current.style.pointerEvents = "none";
            }
          }}
          onSlideChange={(swiper) => {
            const current = swiper.activeIndex;
            const lastIndex =
              swiper.slides.length - swiper.params.slidesPerView;

            rwPrevRef.current.style.opacity = current > 0 ? 1 : 0;
            rwPrevRef.current.style.pointerEvents =
              current > 0 ? "auto" : "none";

            rwNextRef.current.style.opacity = current >= lastIndex ? 0 : 1;
            rwNextRef.current.style.pointerEvents =
              current >= lastIndex ? "none" : "auto";
          }}
          className="wedding-swiper"
        >
          {[
            {
              img: "/Image/24Large.AVIF",
              title: "Pooja and Viral",
              h5: "Inside Vedant Birla's Stunning Birla House Wedding Where Old-School Charm Met Modern Magic",
              date: "24 November 2024",
            },
            {
              img: "/Image/RV3_2872Large.AVIF",
              title: "Ishika and Rimal",
              h5: "A Glamorous Hyderabad Wedding Brimming with Love, Traditions & Celebrities!",
              date: "17 August 2025",
            },
            {
              img: "/Image/0E2A8145Large.AVIF",
              title: "Shloka and Kuber",
              h5: "A Divine Udaipur Wedding That Just Hit Different!",
              date: "25 November 2024",
            },
            {
              img: "/Image/SnapInsta.to_503981262_18505905718021670_7907966258693206855_n.AVIF",
              title: "Riya and Aman",
              h5: "This Cannes Wedding Is Basically The Most Gorgeous Moodboard Come to Life!",
              date: "10 October 2023",
            },
            {
              img: "/Image/Wedding-629.AVIF",
              title: "Neha and Kunal",
              h5: "From 'Sitarabucks' To 'Bunty Dollars', This Gorgeous Beach Wedding Had Some Insane Ideas!",
              date: "12 December 2024",
            },
            {
              img: "/Image/1757965055_image1486.AVIF",
              title: "Neha and Kunal",
              h5: "A Pretty Pastel Goa Wedding That’s The Perfect Mix Of Fun & Feels!",
              date: "12 December 2024",
            },
            {
              img: "/Image/ADI04181Large.AVIF",
              title: "Aarohi and Harsh",
              h5: "This All-Gold Bridal Look With Kaleere Is The Perfect South-Meets-North Wedding Moodboard!",
              date: "18 August 2024",
            },
            {
              img: "/Image/HAR05609.AVIF",
              title: "Vanshika and Tanay",
              h5: "A Devine Udaipur Wedding That Just Hit Different!",
              date: "2 March 2024",
            },
            {
              img: "/Image/31a.AVIF",
              title: "Rachit and Meera",
              h5: "An Intimate & Adventurous Pahadi Engagement That Literally Took A Hike (And Our Hearts)!",
              date: "14 June 2023",
            },
            {
              img: "/Image/SHF07110.AVIF",
              title: "Ananya and Daksh",
              h5: "A Beachside Wedding With Music, Pets & A Little Magic Courtesy WedMeGood Genie!",
              date: "21 April 2024",
            },
          ].map((item, index) => (
            <SwiperSlide key={index}>
              <div className="wedding-card">
                <img src={item.img} className="wedding-img" alt={item.title} />
                <h3 className="wedding-card-title">{item.title}</h3>
                <h5 className="wedding-card-h5">{item.h5}</h5>
                <p className="wedding-card-date">{item.date}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Gallery To Look For Section */}
      <div className="gallery-wedding-section">
        <h2 className="gallery-wedding-title">Gallery to look for</h2>

        {/* LEFT ARROW */}
        <div
          className="gallery-wedding-prev gallery-arrow-btn"
          ref={gwPrevRef}
          style={{ opacity: 0, pointerEvents: "none" }} // initially hidden
        >
          <FaAngleLeft size={22} />
        </div>

        {/* RIGHT ARROW */}
        <div className="gallery-wedding-next gallery-arrow-btn" ref={gwNextRef}>
          <FaAngleRight size={22} />
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          navigation={{
            prevEl: gwPrevRef.current,
            nextEl: gwNextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = gwPrevRef.current;
            swiper.params.navigation.nextEl = gwNextRef.current;
          }}
          onSlideChange={(swiper) => {
            const lastIndex =
              swiper.slides.length - swiper.params.slidesPerView;

            // Left arrow: hidden only on first slide
            if (swiper.activeIndex > 0) {
              gwPrevRef.current.style.opacity = 1;
              gwPrevRef.current.style.pointerEvents = "auto";
            } else {
              gwPrevRef.current.style.opacity = 0;
              gwPrevRef.current.style.pointerEvents = "none";
            }

            // Right arrow: hidden on last slide
            if (swiper.activeIndex >= lastIndex) {
              gwNextRef.current.style.opacity = 0;
              gwNextRef.current.style.pointerEvents = "none";
            } else {
              gwNextRef.current.style.opacity = 1;
              gwNextRef.current.style.pointerEvents = "auto";
            }
          }}
          className="gallery-wedding-swiper"
        >
          {[
            { img: "/Image/bridal-lehenga.AVIF", title: "Lehenga" },
            { img: "/Image/outfits.AVIF", title: "Outfits" },
            { img: "/Image/blouse-designs.AVIF", title: "Blouse Designs" },
            { img: "/Image/sarees.AVIF", title: "Sarees" },
            { img: "/Image/mehndi.AVIF", title: "Mehndi" },
            { img: "/Image/jewellery.AVIF", title: "Jewellery" },
            { img: "/Image/mua.AVIF", title: "Makeup Artist" },
            { img: "/Image/hairstyles.AVIF", title: "Hairstyles" },
            { img: "/Image/decor.AVIF", title: "Decor" },
            { img: "/Image/cakes.AVIF", title: "Cakes" },
          ].map((item, index) => (
            <SwiperSlide key={index}>
              <div className="gallery-card">
                <img src={item.img} className="gallery-img" />
                <h3 className="gallery-title">{item.title}</h3>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Featured Vendors Section */}
      <div className="featured-vendor-section">
        <h2 className="fv-title">Featured Vendors</h2>

        {/* LEFT ARROW */}
        <div
          className="fv-prev arrow-btn"
          ref={fvPrevRef}
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <FaAngleLeft size={22} />
        </div>

        {/* RIGHT ARROW */}
        <div className="fv-next arrow-btn" ref={fvNextRef}>
          <FaAngleRight size={22} />
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={4}
          navigation={{
            prevEl: fvPrevRef.current,
            nextEl: fvNextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = fvPrevRef.current;
            swiper.params.navigation.nextEl = fvNextRef.current;
          }}
          onSlideChange={(swiper) => {
            fvPrevRef.current.style.opacity = swiper.activeIndex > 0 ? 1 : 0;
            fvPrevRef.current.style.pointerEvents =
              swiper.activeIndex > 0 ? "auto" : "none";
          }}
          className="fv-swiper"
        >
          {[
            {
              img: "/Image/1753703127_image2877.AVIF",
              name: "Chaaru Makeup Artist",
              cat: "Bridal Makeup Artists,Koregaon Park",
              price: "₹ 17,000",
              type: "",
              rate: "4.8",
            },
            {
              img: "/Image/1746713532__AMP6697.avif",
              name: "ThyWed Stories",
              cat: "Wedding Photographers",
              price: "₹ 50,000",
              type: "per day",
              rate: "5.0",
            },
            {
              img: "/Image/1743579869_Auraacourtyard5191_Rev.avif",
              name: "Dheeraj Photo Point",
              cat: "Wedding Photographers",
              price: "₹ 40,000",
              type: "per day",
              rate: "5.0",
            },
            {
              img: "/Image/1740119712_s19.avif",
              name: "Frozen Frames",
              cat: "Wedding Photographers",
              price: "₹ 50,000",
              type: "per day",
              rate: "5.0",
            },
            {
              img: "/Image/1742813364_2023_06_03.avif",
              name: "Makeup by Shreya",
              cat: "Bridal Makeup Artists",
              price: "₹ 18,000",
              type: "",
              rate: "4.7",
            },
            {
              img: "/Image/1715197331_0F2A2730.avif",
              name: "Candid Dreams",
              cat: "Wedding Photographers",
              price: "₹ 45,000",
              type: "per day",
              rate: "5.0",
            },
            {
              img: "/Image/1661053064_DSC06043.avif",
              name: "Royal Wedding Shots",
              cat: "Photographers",
              price: "₹ 55,000",
              type: "per day",
              rate: "4.9",
            },
            {
              img: "/Image/1743492158_1.avif",
              name: "Magic Moments",
              cat: "Wedding Photographers",
              price: "₹ 35,000",
              type: "per day",
              rate: "4.8",
            },
            {
              img: "/Image/1648034609_ASH01018.avif",
              name: "Glam by Neha",
              cat: "Makeup Artist",
              price: "₹ 15,000",
              type: "",
              rate: "4.9",
            },
            {
              img: "/Image/1711082256_image8237.avif",
              name: "Wedding Creations",
              cat: "Photography Team",
              price: "₹ 60,000",
              type: "per day",
              rate: "5.0",
            },
            {
              img: "/Image/1718362952_image7825.avif",
              name: "Forever Frames",
              cat: "Wedding Photographers",
              price: "₹ 48,000",
              type: "per day",
              rate: "4.9",
            },
            {
              img: "/Image/1754550438_WhatsApp_Image_2025_08_07_at_11.26.31.avif",
              name: "Lens Masters",
              cat: "Photography",
              price: "₹ 38,000",
              type: "per day",
              rate: "4.8",
            },
            {
              img: "/Image/1762427371_764834531.avif",
              name: "Glow Studio",
              cat: "Makeup Artists",
              price: "₹ 19,000",
              type: "",
              rate: "5.0",
            },
            {
              img: "/Image/1750106994_1000571168.avif",
              name: "Cine Weddings",
              cat: "Wedding Films",
              price: "₹ 70,000",
              type: "per day",
              rate: "5.0",
            },
            {
              img: "/Image/1672866038_DSC08822.avif",
              name: "Moments Factory",
              cat: "Wedding Photographers",
              price: "₹ 52,000",
              type: "per day",
              rate: "4.8",
            },
            {
              img: "/Image/mehndi.avif",
              name: "Classic Studio",
              cat: "Wedding Photography",
              price: "₹ 30,000",
              type: "per day",
              rate: "4.6",
            },
            {
              img: "/Image/hotel.avif",
              name: "Portrait Pro",
              cat: "Photographers",
              price: "₹ 25,000",
              type: "per day",
              rate: "4.7",
            },
            {
              img: "/Image/1675185925_SAN_8773.avif",
              name: "Bright Brides",
              cat: "Bridal Makeup",
              price: "₹ 22,000",
              type: "",
              rate: "4.9",
            },
            {
              img: "/Image/1692534664_FSL00323.avif",
              name: "Wedding Art Studio",
              cat: "Wedding Photography",
              price: "₹ 65,000",
              type: "per day",
              rate: "5.0",
            },
            {
              img: "/Image/1762993024_1000428162.avif",
              name: "Golden Moments",
              cat: "Wedding Photographers",
              price: "₹ 58,000",
              type: "per day",
              rate: "4.9",
            },
          ].map((vendor, index) => (
            <SwiperSlide key={index}>
              <div className="fv-card">
                <div className="fv-img-wrapper">
                  <img src={vendor.img} alt={vendor.name} className="fv-img" />
                  <div className="fv-rating">{vendor.rate} ⭐</div>
                </div>
                <h3 className="fv-name">{vendor.name}</h3>
                <p className="fv-category">{vendor.cat}</p>
                <p className="fv-price">
                  {vendor.price} {vendor.type && `/${vendor.type}`}
                </p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Latest Blog Section. */}

      <div className="latest-blog-section">
        <h2 className="lb-title">Latest Blogs</h2>

        {/* LEFT ARROW */}
        <div
          className="lb-prev arrow-btn"
          ref={prevRef}
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <FaAngleLeft size={22} />
        </div>

        {/* RIGHT ARROW */}
        <div className="lb-next arrow-btn" ref={nextRef}>
          <FaAngleRight size={22} />
        </div>

        <Swiper
          modules={[Navigation]}
          spaceBetween={30}
          slidesPerView={3}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          onSlideChange={(swiper) => {
            if (swiper.activeIndex > 0) {
              prevRef.current.style.opacity = 1;
              prevRef.current.style.pointerEvents = "auto";
            } else {
              prevRef.current.style.opacity = 0;
              prevRef.current.style.pointerEvents = "none";
            }
          }}
          className="lb-swiper"
        >
          {[
            {
              img: "/Image/favourss.avif",
              title: "Wedding Favors That Your Guests Will Fight Over",
              desc: "Lets talk wedding favors! Not those 'oh, another scented candle' moments , but the kind of takeaways that'll have...",
              date: "27 Nov, 2025",
            },
            {
              img: "/Image/Collage5.avif",
              title: "This Indian Wedding Took Over The Pyramids",
              desc: "Vivek and Monica aren't your ordinary couple, they’re the kind who turn real life into a passport of unforgettable...",
              date: "26 Nov, 2025",
            },
            {
              img: "/Image/honeymonnss.avif",
              title:
                "Tell Us Your Vibe And We’ll Tell You Your Perfect Honeymoon",
              desc: "Lets get one thing straight - your honeymoon doesn't have to look like anyone elses.Whether youre all aboutbeach ...",
              date: "26 Nov, 2025",
            },
            {
              img: "/Image/WMG-Blogs-41.avif",
              title: "One Stunning Mehendi Lehenga, Three Brides",
              desc: "Spotted on literally every bridal moodboard,the mirrorwork corest blouse lehenga by ITRH is having...",
              date: "25 Nov, 2025",
            },
            {
              img: "/Image/yash-birla.avif",
              title: "Inside Vedant Virla's Stunning Birla House Wed...",
              desc: "Some wedding dont need grandeur to feel grand , some dont need a sprawling venue to feel infinite,And some li...",
              date: "24 Nov, 2025",
            },

            {
              img: "/Image/exits1.avif",
              title: "Not Just Bridal Entries,Its Time For Grand Cou",
              desc: "If there on trend couple are totally owning lately , its the exit,Because why should the magic end one the pheras...",
              date: "24 Nov, 2025",
            },
            {
              img: "/Image/Collage3.avif",
              title: "A Divine Udaipur Wedding That Just Hit Different",
              desc: "Lets get one thing straight - your honeymoon doesn't have to look like anyone elses.Whether youre all aboutbeach...",
              date: "24 Nov, 2025",
            },
            {
              img: "/Image/WMG-Blogs-26.avif",
              title: "Top Bridal Makeup Trends for 2025",
              desc: "Soft glam, glass skin, nude palettes — here,s everything trending this year...",
              date: "24 Nov, 2025",
            },
            {
              img: "/Image/engagement.avif",
              title: "Top Bridal Makeup Trends for 2025",
              desc: "Soft glam, glass skin, nude palettes — here,s everything trending this year...",
              date: "24 Nov, 2025",
            },
            {
              img: "/Image/sarina.avif",
              title: "Multi-Colored Lehenga Looks To Bookmark F",
              desc: "If there on trend couple are totally owning lately , its the exit,Because why should the magic end one the pheras...",
              date: "24 Nov, 2025",
            },
          ].map((item, index) => (
            <SwiperSlide key={index}>
              <div className="lb-card">
                <img src={item.img} className="lb-img" alt={item.title} />

                <div className="lb-content">
                  <h3 className="lb-heading">{item.title}</h3>
                  <p className="lb-desc">{item.desc}</p>
                  <p className="lb-date">{item.date}</p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Footer Section  */}

      <div className="footer-section">
        {/* About */}
        <div className="footer-about">
          <h4>WedMeGood - Your Personal Wedding Planner</h4>
          <p>
            Plan your wedding with Us
            <br />
            <br />
            WedMeGood is an Indian Wedding Planning Website and app where you
            can find the best wedding vendors, with prices and reviews at the
            click of a button. Whether you are looking to hire wedding planners
            in India, or looking for the top photographers, or just some ideas
            and inspiration for your wedding. WedMeGood can help you solve your
            wedding planning woes through its unique features. With a checklist,
            detailed vendor list, inspiration gallery and blog - you won't need
            to spend hours planning a wedding anymore.
          </p>
        </div>

        {/* Top Grid */}
        <div className="footer-top-grid">
          {/* Contact Section */}
          <div className="footer-column">
            <h4>Contact us to get best deals</h4>
            <div className="footer-contact-box">
              <div>
                <h5>For Vendors</h5>
                <p>vendors@wedmegood.com</p>
                <p>0124-6812346</p>
              </div>
              <div className="footer-divider"></div>
              <div>
                <h5>For Users</h5>
                <p>info@wedmegood.com</p>
                <p>0124-6812345</p>
              </div>
            </div>
            <div className="footer-address">
              <h5>Registered Address</h5>
              <p>
                Second Floor, Ocus Technopolis, Sector 54 Golf <br />
                Course Road, Gurgaon, Haryana, India, 122002
              </p>
            </div>
          </div>

          {/* Social Follow */}
          <div className="footer-column">
            <h4>Follow us on:</h4>
            <div className="footer-social-icons">
              <p>
                <FaFacebookF /> Facebook
              </p>
              <p>
                <FaTwitter style={{ color: "blue" }} /> Twitter
              </p>
              <p>
                <FaPinterestP /> Pinterest
              </p>
              <p>
                <FaInstagram /> Instagram
              </p>
              <p>
                <FaYoutube /> Youtube
              </p>
            </div>
          </div>

          {/* App Download */}
          <div className="footer-column">
            <h4>Get The WedMeGood App</h4>
            <div className="footer-app-buttons">
              <img
                className="app-btn"
                src="/Image/download-app-store.9a3541d8.PNG"
                alt="App Store"
              />
              <img
                className="app-btn"
                src="/Image/download-play-store.787ef1b7.PNG"
                alt="Play Store"
              />
            </div>
          </div>
        </div>

        {/* Blog Subscribe */}
        <div className="footer-subscribe">
          <h4>Get Latest Blog Alerts</h4>
          <div className="subscribe-box">
            <input type="email" placeholder="Email*" />
            <button>Submit</button>
          </div>
          <button className="vendor-btn">Register as a Vendor</button>
        </div>
        {/* Footer Links */}
        <div className="footer-links-grid">
          <div>
            <h4>Start Planning</h4>
            <p>Search By Vendor</p>
            <p>Search By City</p>
            <p>Download Our App</p>
            <p>Top Rated Vendors</p>
            <p>Destination Wedding</p>
          </div>

          <div>
            <h4>Wedding Ideas</h4>
            <p>Wedding Blog</p>
            <p>Wedding Inspiration Gallery</p>
            <p>Real Wedding</p>
            <p>Submit Wedding</p>
          </div>

          <div>
            <h4>Photo Gallery</h4>
            <p>Bridal Wear</p>
            <p>Wedding Jewellery</p>
            <p>Bridal Makeup & Hair</p>
            <p>Wedding Decor</p>
            <p>Wedding Photography</p>
            <p>Groom Wear</p>
            <p>Invitations & Favors</p>
            <p>Wedding Accessories</p>
            <p>Mehendi Designs</p>
          </div>

          <div>
            <h4>Home</h4>
            <p>About WedMeGood</p>
            <p>Careers</p>
            <p>Contact Us</p>
            <p>Site Map</p>
            <p>Terms & Conditions</p>
            <p>Privacy Policy</p>
            <p>Cancellation Policy</p>
          </div>

          <div>
            <h4>Wedding Invitation Maker</h4>
            <p>Wedding Card Designs</p>
            <p>Save the Date Templates</p>
            <p>Invitation Video Templates</p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© 2025 WedMeGood</p>
          <p>Terms & Conditions | Privacy Policy</p>
        </div>
      </div>
    </>
  );
}
export default Home;
