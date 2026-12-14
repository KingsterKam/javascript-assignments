const next = document.getElementById("next");
const previous = document.getElementById("previous");
const submit = document.getElementById("submit");

const card1 =
  "https://discover.hubpages.com/.image/MTc0NDMzMzgzOTYxNjAxMzg0/yu-gi-oh-protagonists-monster-review.jpg";
const card2 =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuVU4aXLm92cRD18t568cRLMvn_PyFRD2VtSdivoVTvg&s=10";
const card3 =
  "https://tcgplayer-cdn.tcgplayer.com/product/27538_in_1000x1000.jpg";
const card4 =
  "https://tcgplayer-cdn.tcgplayer.com/product/243467_in_1000x1000.jpg";
const card5 = "https://i.redd.it/vkmxddjhj9m91.jpg";
const card6 =
  "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/627fe721-846f-4f75-ac61-111ca00b27dd/dcpruhh-c57766db-64bd-44f1-aa6d-b1be2a6aeb64.png/v1/fill/w_740,h_1079,q_70,strp/decode_talker_2nd_artwork__by_alanmac95_dcpruhh-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTE4NSIsInBhdGgiOiIvZi82MjdmZTcyMS04NDZmLTRmNzUtYWM2MS0xMTFjYTAwYjI3ZGQvZGNwcnVoaC1jNTc3NjZkYi02NGJkLTQ0ZjEtYWE2ZC1iMWJlMmE2YWViNjQucG5nIiwid2lkdGgiOiI8PTgxMyJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.2s0cL1jACFDdcLos-oMWqTLlobsaQtjFmClWBRZNNgk";
const card7 = "https://i.redd.it/w6myfxvvyfh41.jpg";
const card8 =
  "https://s3.duellinksmeta.com/cards/66fa8132e0dac04a7f41adcb_w420.webp";
const card9 = "https://i.ebayimg.com/images/g/5RgAAOSwt5dib4I0/s-l400.jpg";
const card10 =
  "https://img.yugipedia.com/b/bf/BlueFangBurstDragon-RD5THS-JP-SPR.png";

const cardList = [
  card1,
  card2,
  card3,
  card4,
  card5,
  card6,
  card7,
  card8,
  card9,
  card10,
];

let listNum = 0;
let img = document.createElement("img");
img.src = card1;
document.body.append(img);

next.addEventListener("click", (e) => {
  e.preventDefault();
  if (listNum > 8) {
    listNum = 0;
  } else {
    listNum++;
  }
  img.src = cardList[listNum];
});
previous.addEventListener("click", (e) => {
  e.preventDefault();
  if (listNum < 1) {
    listNum = cardList.length - 1;
  } else {
    listNum--;
  }
  img.src = cardList[listNum];
});
