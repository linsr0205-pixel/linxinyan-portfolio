(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinksEl = document.querySelector(".nav-links");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const sections = document.querySelectorAll(".snap-section[data-section]");
  const scrollSentinel = document.getElementById("scroll-top-sentinel");
  const yearEl = document.getElementById("year");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  function setActiveSection(sectionId) {
    navLinks.forEach((link) => {
      const isActive = link.dataset.section === sectionId;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;

    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setActiveSection(sectionId);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      scrollToSection(link.dataset.section);

      if (navToggle && navLinksEl) {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "打开菜单");
        navLinksEl.classList.remove("is-open");
      }
    });
  });

  if (navToggle && navLinksEl) {
    navToggle.addEventListener("click", () => {
      const open = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!open));
      navToggle.setAttribute("aria-label", open ? "打开菜单" : "关闭菜单");
      navLinksEl.classList.toggle("is-open", !open);
    });
  }

  if ("IntersectionObserver" in window) {
    if (scrollSentinel && header) {
      const headerObserver = new IntersectionObserver(
        ([entry]) => {
          header.classList.toggle("is-scrolled", !entry.isIntersecting);
        },
        { threshold: 0 }
      );
      headerObserver.observe(scrollSentinel);
    }

    const sectionRatios = new Map();

    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          sectionRatios.set(
            entry.target.dataset.section,
            entry.intersectionRatio
          );
        });

        let activeId = "home";
        let maxRatio = 0;

        sectionRatios.forEach((ratio, id) => {
          if (ratio > maxRatio) {
            maxRatio = ratio;
            activeId = id;
          }
        });

        if (maxRatio > 0) {
          setActiveSection(activeId);
        }
      },
      {
        root: null,
        threshold: [0, 0.15, 0.35, 0.5, 0.65, 0.85, 1],
        rootMargin: `-${Math.round(window.innerHeight * 0.35)}px 0px -${Math.round(window.innerHeight * 0.35)}px 0px`,
      }
    );

    sections.forEach((section) => spyObserver.observe(section));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add("is-inview");
          entry.target
            .querySelectorAll(".reveal")
            .forEach((el) => el.classList.add("is-visible"));
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
    );

    document.querySelectorAll(".section-inview").forEach((section) => {
      revealObserver.observe(section);
    });

    const homeSection = document.getElementById("home");
    if (homeSection) {
      const homeRect = homeSection.getBoundingClientRect();
      if (homeRect.top >= 0 && homeRect.top < window.innerHeight * 0.5) {
        homeSection.classList.add("is-inview");
        homeSection
          .querySelectorAll(".reveal")
          .forEach((el) => el.classList.add("is-visible"));
      }
    }
  } else {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.classList.add("is-visible");
    });
    document.querySelectorAll(".section-inview").forEach((el) => {
      el.classList.add("is-inview");
    });
  }
  const interestData = {
    yunguichuan: {
      title: "云贵川",
      location: "成都、四姑娘山",
      date: "2025.06",
      images: ["siguniangshan.png"],
      tags: ["旅行", "攻略创作"],
      description:
        "围绕云贵川旅行目的地持续输出真实攻略内容，将路线、交通、时间安排和个人体验整理为可收藏的旅行笔记。",
      posts: [
        {
          title: "六月的四姑娘山值得🥰成都一日往返攻略附上",
          image: "siguniangshan.png",
          url: "https://www.xiaohongshu.com/discovery/item/6a2158520000000035026a61?source=webshare&xhsshare=pc_web&xsec_token=ABK4UNVKHzcq0w4rgV-oMs3PqU5AmoYQU2NqOM6i2j-2c=&xsec_source=pc_share",
          stats: {
            likes: "100+",
            saves: "60+",
            comments: "40+",
          },
        },
      ],
    },
    jiangzhehu: {
      title: "江浙沪",
      location: "乌镇",
      date: "2025",
      images: ["wuzhenzhusu.png"],
      tags: ["旅行", "攻略创作", "住宿攻略"],
      description:
        "围绕江浙沪旅行目的地记录真实住宿体验和路线安排，将旅行中的选择过程整理为可参考的攻略内容。",
      posts: [
        {
          title: "乌镇两天一夜平价攻略/住宿篇🛏️",
          image: "wuzhenzhusu.png",
          url: "https://www.xiaohongshu.com/discovery/item/6812179c0000000022037ba1?source=webshare&xhsshare=pc_web&xsec_token=ABq6xmM8RTScYCLO4kEdmZiHm_cI1-jRUewmuKp-qVHxw=&xsec_source=pc_share",
          stats: {
            likes: "250+",
            saves: "240+",
            comments: "40+",
          },
        },
      ],
    },
    quanzhou: {
      title: "泉州",
      location: "福建泉州",
      date: "2024",
      images: ["quanzhoupaizhao.png"],
      tags: ["城市发现", "拍摄体验"],
      description:
        "记录泉州旅行中的城市体验与拍摄消费场景，把真实体验整理为更直观的分享内容。",
      posts: [
        {
          title: "在泉州！超平价的富士自助拍摄🎬",
          image: "quanzhoupaizhao.png",
          url: "https://www.xiaohongshu.com/discovery/item/681b49df000000002202b06a?source=webshare&xhsshare=pc_web&xsec_token=ABMG8Dyj7tUjMMr4mWCzil-PS5et9JFkdpwEQK8CmdNyM=&xsec_source=pc_share",
          stats: {
            likes: "140+",
            saves: "60+",
          },
        },
      ],
    },
    "travel-content": {
      title: "攻略创作",
      location: "小红书、朋友圈、个人记录",
      date: "2024 - 2025",
      images: ["xiaohongshu.png", "siguniangshan.png", "photo.jpg"],
      tags: ["内容运营", "旅行攻略", "用户视角"],
      description:
        "围绕路线规划、预算、拍照点与真实体验整理旅行攻略，把个人体验转化为更易被搜索和收藏的内容。",
      link: "#accounts",
      linkText: "回到兴趣模块",
    },
    "food-exploration": {
      title: "探店合作",
      location: "成都、广州、校园周边",
      date: "2023 - 2025",
      images: ["quanzhoutandian.png"],
      tags: ["美食", "探店合作", "种草内容"],
      description:
        "记录餐厅环境、菜品体验与消费场景，用真实体验和清晰表达完成探店内容分享。",
      posts: [
        {
          title: "泉州也能吃到云南菜啦",
          image: "quanzhoutandian.png",
          url: "https://www.xiaohongshu.com/discovery/item/66190948000000001a00edc4?source=webshare&xhsshare=pc_web&xsec_token=ABpMM-KiUas9epzqkkb3tgl5iAFzJUSI-2-LbMKAFrLLY=&xsec_source=pc_share",
          stats: {
            likes: "60+",
            saves: "10+",
          },
        },
      ],
    },
    "campus-food": {
      title: "校园美食",
      location: "校园食堂与周边商圈",
      date: "2021 - 2025",
      images: ["huadameishi.png"],
      tags: ["校园生活", "学生消费", "内容记录"],
      description:
        "记录校园周边真实、高频的美食体验，从学生视角分享更日常、更有参考价值的美食内容。",
      posts: [
        {
          title: "泉州｜又一家大学生69折火锅！",
          image: "quanzhoumeishi.png",
          url: "https://www.xiaohongshu.com/discovery/item/6665b3b3000000000600585c?source=webshare&xhsshare=pc_web&xsec_token=ABt6lrVEl99DRPBdd1qAbykHOMlitLNxqLGk1m82T4kWY=&xsec_source=pc_share",
          stats: {
            likes: "300+",
            saves: "120+",
            comments: "70+",
          },
        },
        {
          title: "泉州｜在华大学生街kuku吃的日常🍽️",
          image: "huadameishi.png",
          url: "https://www.xiaohongshu.com/discovery/item/671b52350000000021006ee1?source=webshare&xhsshare=pc_web&xsec_token=ABIm3CuuUy5hG6D1JrIMP8WbktBqjat_Zo9HAUs5x-wVg=&xsec_source=pc_share",
          stats: {
            likes: "80+",
            saves: "40+",
            comments: "20+",
          },
        },
      ],
    },
    "city-discovery": {
      title: "城市美食",
      location: "成都、广州、泉州",
      date: "2023 - 2025",
      images: ["wuzhenmeishi.png"],
      tags: ["城市特色", "生活方式", "景区美食"],
      description:
        "持续记录在居住地和旅行地真实体验到的城市美食，关注本地特色、价格体验与内容分享价值。",
      posts: [
        {
          title: "在乌镇吃到的超平价本地菜！",
          image: "wuzhenmeishi.png",
          url: "https://www.xiaohongshu.com/discovery/item/67ee7aa2000000001c0140da?source=webshare&xhsshare=pc_web&xsec_token=ABYg_kNkbtY20rjtaRbiaBQwAmCmBywtiDETbnt7N4eys=&xsec_source=pc_share",
          stats: {
            likes: "1000+",
            saves: "830+",
            comments: "40+",
          },
        },
      ],
    },
    huangshan: {
      title: "登山",
      location: "安徽黄山",
      date: "2025",
      images: ["huangshan.png"],
      tags: ["黄山", "华山", "户外"],
      description:
        "记录登山路线、行程安排和体力管理经验，把真实户外体验整理成更容易参考的攻略内容。",
      posts: [
        {
          title: "轻松拿下黄山一日游攻略📝",
          image: "huangshan.png",
          url: "https://www.xiaohongshu.com/discovery/item/686fac92000000000b02c4ff?source=webshare&xhsshare=pc_web&xsec_token=ABrYqSUuhNR2Cfhf-xq3t_5CPv30L5Y7hKKLHOOk2GPQs=&xsec_source=pc_share",
          stats: {
            likes: "50+",
            saves: "30+",
          },
        },
      ],
    },
    huashan: {
      title: "华山",
      location: "陕西华山",
      date: "2024",
      images: ["siguniangshan.png", "person.jpg", "photo.jpg"],
      tags: ["户外", "登山", "路线规划"],
      description:
        "在陡峭山路和长距离行走中体验户外运动的挑战感，也进一步理解安全规划与节奏控制的重要性。",
    },
    hiking: {
      title: "徒步",
      location: "山野路线与城市周边",
      date: "2023 - 2025",
      images: ["siguniangshan.png", "photo.jpg", "person.jpg"],
      tags: ["徒步", "自然体验", "户外社群"],
      description:
        "持续尝试不同强度的徒步路线，关注户外活动中的社群氛围、装备选择和体验分享。",
    },
    "outdoor-discovery": {
      title: "待探索体验",
      location: "更多户外场景",
      date: "持续探索",
      images: ["siguniangshan.png", "photo.jpg", "person.jpg"],
      tags: ["户外", "新体验", "持续探索"],
      description:
        "登山和徒步之外，也希望继续探索更多户外运动，把真实体验、准备过程和攻略记录下来。",
    },
    "music-festival": {
      title: "音乐节",
      location: "成都、广州等城市",
      date: "2023 - 2025",
      images: ["photo.jpg", "person.jpg", "xiaohongshu.png"],
      tags: ["音乐现场", "青年文化", "情绪消费"],
      description:
        "喜欢在开放场域中感受音乐与人群情绪的流动，关注音乐节如何成为年轻人的生活方式表达。",
    },
    livehouse: {
      title: "Livehouse",
      location: "城市小型演出空间",
      date: "2024 - 2025",
      images: ["person.jpg", "photo.jpg", "xiaohongshu.png"],
      tags: ["现场演出", "社群文化", "内容传播"],
      description:
        "在更近距离的音乐现场观察乐队、观众与空间之间的互动，理解垂直兴趣社群的凝聚方式。",
    },
    concert: {
      title: "演唱会",
      location: "大型演出场馆",
      date: "2023 - 2025",
      images: ["photo.jpg", "xiaohongshu.png", "person.jpg"],
      tags: ["演出活动", "粉丝经济", "情绪价值"],
      description:
        "关注大型演出活动中的仪式感、粉丝互动与社交传播，理解内容消费背后的情绪价值。",
    },
    "pop-music": {
      title: "流行音乐",
      location: "日常歌单与现场活动",
      date: "长期关注",
      images: ["xiaohongshu.png", "photo.jpg", "person.jpg"],
      tags: ["流行文化", "音乐内容", "趋势观察"],
      description:
        "通过歌单、演出和社交平台内容持续关注流行音乐趋势，也把它作为理解青年情绪和内容偏好的入口。",
    },
  };

  const modal = document.getElementById("interestModal");
  const content = document.getElementById("interestModalContent");
  const closeButton = document.querySelector(".interest-close");
  let lastFocusedElement = null;

  function closeModal() {
    if (!modal) return;

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  }

  function renderModal(item) {
    if (!modal || !content || !item) return;

    const postMarkup = item.posts?.length
      ? `
        <div class="modal-posts">
          ${item.posts
            .map(
              (post) => `
                <article class="modal-post-card">
                  <a class="modal-post-image" href="${post.url}" target="_blank" rel="noopener noreferrer" aria-label="打开小红书帖子：${post.title}">
                    <img src="${post.image}" alt="${post.title}" loading="lazy" decoding="async" />
                  </a>
                  <div class="modal-post-content">
                    <span class="modal-post-platform">Xiaohongshu Post</span>
                    <a class="modal-post-title" href="${post.url}" target="_blank" rel="noopener noreferrer">${post.title}</a>
                    ${
                      post.stats
                        ? `
                          <div class="modal-post-stats" aria-label="帖子互动数据">
                            <span>点赞 ${post.stats.likes}</span>
                            <span>收藏 ${post.stats.saves}</span>
                            ${post.stats.comments ? `<span>评论 ${post.stats.comments}</span>` : ""}
                          </div>
                        `
                        : ""
                    }
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      `
      : "";
    const linkMarkup = item.link
      ? `<a class="modal-link" href="${item.link}">${item.linkText || "查看详情"}</a>`
      : "";

    content.innerHTML = `
      <div class="modal-body">
        <h2 class="modal-title" id="interestModalTitle">${item.title}</h2>
        <div class="modal-tags">
          ${item.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <p class="modal-text">${item.description}</p>
        ${postMarkup}
        ${linkMarkup}
      </div>
    `;

    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeButton?.focus();
  }

  document.querySelectorAll(".interest-tag").forEach((tag) => {
    const openFromTag = () => {
      lastFocusedElement = tag;
      renderModal(interestData[tag.dataset.interest]);
    };

    tag.addEventListener("click", openFromTag);
    tag.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openFromTag();
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("show")) {
      closeModal();
    }
  });

  modal?.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  closeButton?.addEventListener("click", closeModal);
})();
