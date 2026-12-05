"use client";

import { useEffect } from "react";

const revealSelector = "[data-reveal]";

export default function ScrollRevealObserver() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    document.documentElement.classList.add("has-scroll-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -8% 0px",
        threshold: 0.08,
      },
    );

    const updateNode = (node: Node, action: (element: HTMLElement) => void) => {
      if (!(node instanceof HTMLElement)) {
        return;
      }

      if (node.matches(revealSelector)) {
        action(node);
      }

      node.querySelectorAll<HTMLElement>(revealSelector).forEach(action);
    };

    document
      .querySelectorAll<HTMLElement>(revealSelector)
      .forEach((element) => observer.observe(element));

    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) =>
          updateNode(node, (element) => observer.observe(element)),
        );
        record.removedNodes.forEach((node) =>
          updateNode(node, (element) => observer.unobserve(element)),
        );
      });
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, []);

  return null;
}
