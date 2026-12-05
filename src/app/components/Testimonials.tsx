"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const clientPhotos = [
  {
    src: "/images/client 1.jpg",
    alt: "Client family holding their new puppy",
  },
  {
    src: "/images/client 2.jpg",
    alt: "Client couple with their puppy",
  },
  {
    src: "/images/client 3.jpg",
    alt: "Client holding a small puppy",
  },
  {
    src: "/images/client 4.jpg",
    alt: "Client holding a Labrador puppy",
  },
  {
    src: "/images/client 5.jpg",
    alt: "Client with a puppy and a Siberian Husky",
  },
  {
    src: "/images/client 6.jpg",
    alt: "Client couple holding their white puppy",
  },
  {
    src: "/images/client 7.jpg",
    alt: "Client with two Siberian Huskies",
  },
  {
    src: "/images/client 8.jpg",
    alt: "Client holding a Chow Chow puppy",
  },
  {
    src: "/images/client 9.jpg",
    alt: "Clients holding their golden puppy",
  },
];

const reviews = [
  {
    quote:
      "My experience has been welcoming and comforting. My furry babies adore their grooming sessions, and the staff is kind and patient. Thank you!",
    name: "Irbeen Kohil",
    initials: "I",
    source: null,
  },
  {
    quote:
      "I got my pet, Whiskey, from here. Great service. Mr. Kishan is always happy to help and available. Thank you so much!",
    name: "Chahhat Soni",
    initials: "C",
    source: null,
  },
  {
    quote:
      "Great experience from start to finish. Everything was easy and the service was excellent.",
    name: "Neha Kapoor",
    initials: "N",
    source: null,
  },
  {
    quote:
      "Krishan guided me through the process, and my playful Maltipoo bonded with me quickly.",
    name: "Yashpreet Saini",
    initials: "Y",
    source: "Google review summary · GS Dog Kennel",
  },
  {
    quote:
      "We got helpful guidance choosing a Labrador for our home, even with a Husky already in the family.",
    name: "Sania B",
    initials: "S",
    source: "Google review summary · GS Dog Kennel",
  },
  {
    quote:
      "Our Doberman has a lovely temperament. The purchase and delivery went smoothly, and the team was supportive.",
    name: "Vishal",
    initials: "V",
    source: "Google review summary · GS Dog Kennel",
  },
  {
    quote:
      "My Samoyed is healthy and playful, with a wonderful temperament. I appreciated the care throughout.",
    name: "Madan Kumar",
    initials: "M",
    source: "Google review summary · GS Dog Kennel",
  },
  {
    quote:
      "Our Doberman is healthy and energetic. Delivery was well organized, and the team supported us throughout.",
    name: "Uday Khatri",
    initials: "U",
    source: "Google review summary · GS Dog Kennel",
  },
  {
    quote:
      "Booking and delivery were straightforward, and our Chow Chow has become a joyful addition to the family.",
    name: "Tanish Rana",
    initials: "T",
    source: "Google review summary · GS Dog Kennel",
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % reviews.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused]);

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + reviews.length) % reviews.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % reviews.length);
  }

  return (
    <section className="reviews-section" aria-labelledby="reviews-title">
      <div className="section-heading" data-reveal="up">
        <p className="eyebrow">KIND WORDS FROM PET PARENTS</p>
        <h2 id="reviews-title">What our customers say.</h2>
        <p>Real experiences from our happy customers.</p>
      </div>

      <div className="client-gallery-heading" data-reveal="left">
        <p className="eyebrow">LIFE WITH THEIR NEW BEST FRIENDS</p>
        <h3>Our Client Images</h3>
      </div>
      <div
        className="client-gallery"
        data-reveal="right"
        role="region"
        aria-label="Photos of GS Pet Store clients with their pets"
        tabIndex={0}
      >
        <div className="client-gallery-track">
          {[false, true].map((isDuplicate) => (
            <div
              className="client-gallery-group"
              key={isDuplicate ? "duplicate" : "original"}
              aria-hidden={isDuplicate}
            >
              {clientPhotos.map((photo) => (
                <figure className="client-gallery-card" key={photo.src}>
                  <Image
                    src={photo.src}
                    alt={isDuplicate ? "" : photo.alt}
                    fill
                    sizes="(max-width: 760px) 150px, 205px"
                  />
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        className="testimonial-carousel"
        data-reveal="up"
        aria-roledescription="carousel"
        aria-label="Customer testimonials"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsPaused(false);
          }
        }}
      >
        <div className="testimonial-window">
          <div
            className="testimonial-track"
            style={{
              width: `${reviews.length * 100}%`,
              transform: `translateX(-${(activeIndex * 100) / reviews.length}%)`,
            }}
          >
            {reviews.map((review, index) => (
              <article
                className="review-card"
                key={review.name}
                style={{ flexBasis: `${100 / reviews.length}%` }}
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${reviews.length}`}
                aria-hidden={activeIndex !== index}
                inert={activeIndex !== index}
              >
                <div className="review-customer">
                  <span className="review-avatar" aria-hidden="true">
                    {review.initials}
                  </span>
                  <div>
                    <p className="review-name">{review.name}</p>
                    <p className="review-stars" aria-label="5 out of 5 stars">
                      ★★★★★
                    </p>
                  </div>
                  <span className="review-quote-mark" aria-hidden="true">
                    “
                  </span>
                </div>
                <blockquote>{review.quote}</blockquote>
                {review.source && (
                  <a
                    className="review-source"
                    href="https://share.google/EwnfNULK0F1oPers8"
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    {review.source}
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="carousel-controls">
          <button
            className="carousel-arrow"
            type="button"
            aria-label="Previous testimonial"
            onClick={showPrevious}
          >
            ←
          </button>
          <div className="carousel-dots" aria-label="Choose a testimonial">
            {reviews.map((review, index) => (
              <button
                className={`carousel-dot${activeIndex === index ? " is-active" : ""}`}
                type="button"
                key={review.name}
                aria-label={`Show testimonial ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
          <button
            className="carousel-arrow"
            type="button"
            aria-label="Next testimonial"
            onClick={showNext}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
