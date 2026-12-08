(() => {
  const stories = {
    nature: {
      category: "Nature", title: "Serene Mountain Lake",
      description: "Discover the beauty of untouched landscapes and peaceful moments in nature. A collection of inspiring scenes captured around the world.",
      caption: "Where beauty meets tranquility.", image: "assets/nature.svg", counter: "01 / 04"
    },
    portraits: {
      category: "Portraits", title: "Stories Behind Every Face",
      description: "Explore expressive portraits and the unique stories, emotions and personalities behind every face.",
      caption: "Every face tells a story.", image: "assets/portraits.svg", counter: "02 / 04"
    },
    architecture: {
      category: "Architecture", title: "Modern City Structures",
      description: "Explore stunning buildings, geometric forms and contemporary architectural design from around the world.",
      caption: "Design shaped by imagination.", image: "assets/architecture.svg", counter: "03 / 04"
    },
    lifestyle: {
      category: "Lifestyle", title: "Moments Worth Remembering",
      description: "Capture everyday moments, meaningful connections and the little experiences that make life beautiful.",
      caption: "Find beauty in every detail.", image: "assets/lifestyle.svg", counter: "04 / 04"
    }
  };

  function updateExplorer(root, key) {
    const data = stories[key];
    root.querySelectorAll(".category-option").forEach(button => {
      const selected = button.dataset.category === key;
      button.classList.toggle("active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    const card = root.querySelector(".story-card");
    const image = card.querySelector(".story-image");
    image.src = data.image;
    image.alt = data.title;
    card.querySelector(".story-category").textContent = data.category;
    card.querySelector("h3").textContent = data.title;
    card.querySelector(".story-copy p").textContent = data.description;
    const caption = card.querySelector(".image-caption");
    if (caption) caption.textContent = data.caption;
    const counter = card.querySelector(".story-counter");
    if (counter) counter.textContent = data.counter;
  }

  document.querySelectorAll(".explorer").forEach(root => {
    root.querySelectorAll(".category-option").forEach(button => {
      button.addEventListener("click", () => updateExplorer(root, button.dataset.category));
    });
    root.querySelector(".read-more").addEventListener("click", () => {
      const title = root.querySelector(".story-card h3").textContent;
      const status = root.querySelector(".story-card .story-copy p");
      const original = status.textContent;
      status.textContent = `${original} You are viewing the ${title} collection.`;
    });
  });
})();