(function () {
  const wonders = [
    {
      title: "1. Vịnh Hạ Long",
      description: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
      image: "images/1-vinh-ha-long.jpg",
      alt: "Toàn cảnh Vịnh Hạ Long với các hòn đảo đá vôi xanh ngọc và thuyền du lịch",
    },
    {
      title: "2. Hang Sơn Đoòng",
      description: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
      image: "images/2-son-doong.jpg",
      alt: "Ánh sáng tự nhiên chiếu qua hố sụt bên trong Hang Sơn Đoòng",
    },
    {
      title: "3. Thác Bản Giốc",
      description: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
      image: "images/3-thac-ban-gioc.jpg",
      alt: "Thác Bản Giốc nhiều tầng nước đổ xuống giữa núi rừng Cao Bằng",
    },
    {
      title: "4. Fansipan",
      description: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
      image: "images/4-fansipan.jpg",
      alt: "Chóp đỉnh Fansipan 3143m giữa biển mây Sa Pa",
    },
    {
      title: "5. Đồng bằng sông Cửu Long",
      description: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
      image: "images/5-mekong.jpg",
      alt: "Cảnh sông nước và bến thuyền miền Tây tại Đồng bằng sông Cửu Long",
    },
    {
      title: "6. Động Phong Nha",
      description: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
      image: "images/6-phong-nha.jpg",
      alt: "Hệ thống thạch nhũ nhiều màu sắc bên trong Động Phong Nha",
    },
  ];

  const grid = document.getElementById("wonders-grid");
  if (!grid) {
    return;
  }

  const fragment = document.createDocumentFragment();

  wonders.forEach((item) => {
    const card = document.createElement("article");
    card.className = "the";
    card.setAttribute("role", "listitem");

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = item.alt;

    const body = document.createElement("div");
    body.className = "card-body";

    const heading = document.createElement("h2");
    heading.className = "card-title";
    heading.textContent = item.title;

    const desc = document.createElement("p");
    desc.className = "card-desc";
    desc.textContent = item.description;

    body.appendChild(heading);
    body.appendChild(desc);
    card.appendChild(img);
    card.appendChild(body);
    fragment.appendChild(card);
  });

  grid.appendChild(fragment);
})();
