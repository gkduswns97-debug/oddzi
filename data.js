// 이 파일만 고치면 페이지 전체가 바뀝니다.
// status(상태): "개발 중" / "출시" / "예정" / "완료"
// play(플레이 링크): 출시하면 로블록스 게임 주소를 넣습니다. 비어 있으면 버튼이 인스타그램으로 연결됩니다.
window.ODDZI = {
  instagram: "https://www.instagram.com/oddzi_blox/",
  now: 1, // 지금 만들거나 가장 최근에 나온 게임 번호
  games: [
    { no: 1, title: "", status: "개발 중", line: "바다 위에서 내 가게를 키우는 게임", cover: "img/game01-cover.webp", play: "", date: "", post: "" },
    { no: 2, title: "", status: "예정", line: "", cover: "", play: "", date: "", post: "" },
    { no: 3, title: "", status: "예정", line: "", cover: "", play: "", date: "", post: "" },
    { no: 4, title: "", status: "예정", line: "", cover: "", play: "", date: "", post: "" },
    { no: 5, title: "", status: "예정", line: "", cover: "", play: "", date: "", post: "" }
  ],
  // 이름이 정해지면 names를 []로 비우고 위 title에 이름을 넣습니다.
  names: ["욕심상점", "옆집에 폭탄", "가라앉는 야시장"],
  votePost: "", // 이름 추천을 받는 게시물 주소. 비어 있으면 프로필로 연결됩니다.
  // post: 관련 릴스 주소. 비어 있으면 링크 없이 글만 보입니다.
  news: [
    { date: "12월 30일", text: "첫 게임 이름 후보 3개를 골랐어요", post: "" },
    { date: "12월 30일", text: "가게를 5단계까지 키울 수 있게 됐어요", post: "" },
    { date: "12월 29일", text: "바다 위 가게 맵을 새로 만들었어요", post: "" }
  ]
};
