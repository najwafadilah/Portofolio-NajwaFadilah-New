const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";

      document.querySelectorAll(".nav-links a").forEach((item) => {
        item.classList.remove("active");
      });
      link.classList.add("active");
    });
  });
}

const portrait = document.querySelector(".portrait-glass");

if (portrait) {
  portrait.addEventListener("pointermove", (e) => {
    const rect = portrait.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 18;
    const rotateX = (0.5 - y) * 18;

    portrait.classList.add("is-tilting");

    portrait.style.transform = `
      perspective(800px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.03)
    `;
  });

  function resetPortrait() {
    portrait.classList.remove("is-tilting");
    portrait.style.transform = "";
  }

  portrait.addEventListener("pointerleave", resetPortrait);
  portrait.addEventListener("pointerup", resetPortrait);
  portrait.addEventListener("pointercancel", resetPortrait);
}

// TECH STACK - CLICK TO SELECT
const techItems = document.querySelectorAll(".tech-item");

techItems.forEach((item) => {
  item.addEventListener("click", () => {

    // Hapus pilihan sebelumnya
    techItems.forEach((tool) => {
      tool.classList.remove("active");
    });

    // Aktifkan aplikasi yang dipilih
    item.classList.add("active");
  });
});


const projectData = [
  {
    category: "CYBER SECURITY / WEB DEVELOPMENT",
    title: "Academic Document Archive",
    description:
      "Developed a web-based academic document archiving system integrated with digital signatures to maintain the authenticity, integrity, and security of academic documents.",
    image: "./assets/signaturechecker.png",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    link: "https://alamat-project-kamu.com",
    github: "https://github.com/username/repository"
  },
  {
    category: "WEB DEVELOPMENT / DECISION SUPPORT SYSTEM",
    title: "Bank Credit Approval System",
    description:
      "A web-based decision support system designed to assess customer credit eligibility and application risk using Fuzzy Mamdani logic.",
    image: "./assets/Sistem Bank.png",
    technologies: ["HTML", "CSS", "JavaScript", "Fuzzy Mamdani"],
    link: "https://alamat-project-kamu.com",
    github: "https://github.com/username/repository"
  },
  {
    category: "INFORMATION RETRIEVAL / WEB DEVELOPMENT",
    title: "Academic Paper Retrieval System",
    description:
      "Developed as a team project for the Information Retrieval course, this system was designed to help users find relevant academic papers through two retrieval approaches: Boolean Retrieval and Vector Space Model (VSM). The system processes a collection of 100 research papers and provides keyword-based searching using Boolean operators (AND, OR, NOT), as well as similarity-based document ranking using TF-IDF and Cosine Similarity..",
    image: "assets/WebPaperRetrieval.png",
    technologies: [
    "Python",
    "Flask",
    "HTML",
    "CSS",
    "JavaScript",
    "NLTK",
    "TF-IDF",
    "Cosine Similarity",
    "Boolean Retrieval",
    "Vector Space Model" ],
    link: "https://ir-paper-retrieval.vercel.app/",
    github: "https://github.com/username/repository"
  },
  
  {
    category: "NETWORK ENGINEERING / NETWORK ADMINISTRATION",
    title: "Campus Network Infrastructure Design",
    description:
      "Designed and simulated a two-campus network infrastructure with VLAN segmentation, dynamic routing, network services, and security configurations to establish reliable and secure communication between campus locations.",
    image: "assets/topologi jaringan.png",
    technologies: [
      "Cisco Packet Tracer",
      "IPv4",
      "Subnetting",
      "VLAN",
      "OSPF",
      "DHCP",
      "DNS",
      "NAT/PAT",
      "ACL",
      "SSH",
      "IPsec VPN"
    ],
    link: "https://alamat-project-kamu.com",
    github: "https://github.com/username/repository"
  },

  
  {
    category: "MOBILE APP DEVELOPMENT / UI/UX DESIGN / SOFTWARE TESTING",
    title: "Canteen'q - Digital Canteen Ordering App",
    description:
      "A mobile-based food ordering application designed to simplify the canteen ordering experience. Contributed to UI/UX mockup design, interface planning, and User Acceptance Testing (UAT) to evaluate application functionality and usability.",
    image: "assets/mockup qanteenq.png",
    technologies: [
      "UI/UX Design",
      "Figma",
      "Android Studio",
      "Firebase Authentication",
      "User Acceptance Testing",
      "Functional Testing"
    ],
    link: "https://alamat-project-kamu.com",
    github: "https://github.com/username/repository"
  },

  {
    category: "MOBILE APP DEVELOPMENT / UI/UX DESIGN / PROTOTYPING",
    title: "Smart Parking System Prototype",
    description:
      "Designed the interface and prototype of a mobile-based Smart Parking application to help users search for and monitor parking slot availability. The project covers the complete user flow, including Splash Screen, Login/Register, Main Dashboard, parking area search, status notifications, parking booking history, and user profile settings.",
    image: "assets/Smart Parking System Prototype.png",
    technologies: [
      "UI/UX Design",
      "Figma",
      "Mobile App Prototyping",
      "User Flow Design",
      "Wireframing"
    ],
    link: "https://alamat-project-kamu.com",
    github: "https://github.com/username/repository"
}

];

function openProject(index) {
  const project = projectData[index];
  if (!project) return;

  document.getElementById("modalCategory").textContent = project.category;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.description;

  const modalImage = document.getElementById("modalImage");
  modalImage.src = project.image;
  modalImage.alt = project.title;

  document.getElementById("modalVisit").href = project.link || "#";
  document.getElementById("modalGithub").href = project.github || "#";

  document.getElementById("modalTech").innerHTML =
    project.technologies
      .map(tech => `<span>${tech}</span>`)
      .join("");

  document.getElementById("projectModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  document.getElementById("projectModal").classList.remove("active");
  document.body.style.overflow = "";
}

function closeProjectOutside(event) {
  if (event.target.id === "projectModal") {
    closeProject();
  }
}

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    closeProject();
  }
});


/* =================================
   GSAP - INTERACTIVE 3D ID CARD
================================= */

const aboutIdCard = document.getElementById("aboutIdCard");
const aboutIdStage = document.querySelector(".about-id-stage");

if (aboutIdCard && aboutIdStage && window.gsap) {

  // INITIAL POSITION
  gsap.set(aboutIdStage, {
    y: -130,
    rotation: -9,
    transformOrigin: "50% 0%"
  });

  // DROP AND BOUNCE
  gsap.to(aboutIdStage, {
    y: 0,
    rotation: 0,
    duration: 1.8,
    ease: "bounce.out",
    delay: 0.3,
    onComplete: () => {

      // FLOATING AFTER DROP
      gsap.to(aboutIdStage, {
        y: -9,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }
  });

  // MOUSE MOVEMENT - 3D TILT
  aboutIdStage.addEventListener("pointermove", (event) => {

    if (event.pointerType === "touch") return;

    const rect = aboutIdStage.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const tiltX = (0.5 - y) * 24;
    const tiltY = (x - 0.5) * 24;

    gsap.to(aboutIdCard, {
      "--tilt-x": `${tiltX}deg`,
      "--tilt-y": `${tiltY}deg`,
      duration: 0.35,
      ease: "power2.out"
    });

  });

  // RESET WHEN MOUSE LEAVES
  aboutIdStage.addEventListener("pointerleave", () => {

    gsap.to(aboutIdCard, {
      "--tilt-x": "0deg",
      "--tilt-y": "0deg",
      duration: 0.6,
      ease: "elastic.out(1, 0.5)"
    });

  });

  // CLICK TO FLIP
  let flipped = false;

  aboutIdCard.addEventListener("click", () => {

    flipped = !flipped;

    gsap.to(aboutIdCard, {
      "--flip": flipped ? "180deg" : "0deg",
      duration: 0.9,
      ease: "power2.inOut"
    });

  });

}

// GLOBAL BACKGROUND ANIMATION WITH GSAP
if (window.gsap) {
  gsap.to(".blob-one", {
    x: 180,
    y: 120,
    duration: 9,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".blob-two", {
    x: -160,
    y: 140,
    duration: 11,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".blob-three", {
    x: 100,
    y: -130,
    duration: 10,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });
}

/* =====================================
   GSAP SCROLL ANIMATIONS
===================================== */

if (window.gsap && window.ScrollTrigger) {

  gsap.registerPlugin(ScrollTrigger);

  // ANIMATION HOME
  // ANIMATION HOME
const homeTimeline = gsap.timeline({
  defaults: {
    ease: "power3.out"
  }
});

homeTimeline
  .fromTo(
    ".hero-content > *",
    {
      y: 35,
      opacity: 0
    },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      stagger: 0.18
    }
  )
  .fromTo(
    ".hero-portrait",
    {
      y: 100,
      opacity: 0,
      scale: 0.88
    },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: 1.3,
      ease: "back.out(1.4)"
    },
    "-=0.5"
  )
  .fromTo(
    ".scroll-cue",
    {
      opacity: 0,
      y: 15
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.7
    },
    "-=0.3"
  );

  // FUNCTION UNTUK ANIMASI SETIAP SECTION
  function createScrollAnimation(sectionSelector, elementsSelector) {

    const section = document.querySelector(sectionSelector);

    if (!section) return;

    const elements = section.querySelectorAll(elementsSelector);

    if (!elements.length) return;

    gsap.fromTo(
      elements,
      {
        y: 40,
        opacity: 0
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.14,
        ease: "power3.out",

        scrollTrigger: {
          trigger: section,
          start: "top 78%",
          end: "bottom 15%",
          toggleActions: "play reverse play reverse"
        }
      }
    );
  }


  // ABOUT
  createScrollAnimation(
    "#about",
    ".about-copy .section-kicker, .about-copy h2, .about-description, .about-skills span"
  );

  // ID CARD DROP ANIMATION
gsap.fromTo(
  "#about .about-id-stage",
  {
    y: -150,
    rotation: -12,
    opacity: 0,
    transformOrigin: "50% 0%"
  },
  {
    y: 0,
    rotation: 0,
    opacity: 1,
    duration: 1.8,
    ease: "bounce.out",

    scrollTrigger: {
      trigger: "#about",
      start: "top 75%",
      toggleActions: "play reverse play reverse"
    }
  }
);


  // TOOLS & SKILLS
  createScrollAnimation(
    "#tools",
    ".section-kicker, #tools h2, #tools .section-lead, .tech-category"
  );


  // PROJECTS
  createScrollAnimation(
    "#projects",
    ".section-kicker, #projects h2, .project-card"
  );


  // EXPERIENCE
  createScrollAnimation(
    "#experience",
    ".experience-header > *, .experience-card"
  );


  // CONTACT
  createScrollAnimation(
    "#contact",
    ".section-kicker, .contact-intro > *, .contact-detail"
  );


  // REFRESH SCROLLTRIGGER SETELAH HALAMAN DIMUAT
  window.addEventListener("load", () => {
    ScrollTrigger.refresh();
  });

}