let classifier;
let imageModelURL = 'https://teachablemachine.withgoogle.com/models/jN8A5yARo/';
let video;
let label = "";

function preload() {
  classifier = ml5.imageClassifier(imageModelURL + 'model.json');
}

function setup() {
  createCanvas(320, 260);
  video = createCapture(VIDEO);
  video.size(320, 240);
  video.hide();
  classifyVideo();
}

function draw() {
  clear();
  image(video, 0, 0, width, height);
}

function classifyVideo() {
  classifier.classify(video, gotResult);
}

function gotResult(error, results) {
  if (error) {
    console.error(error);
    return;
  }

  label = results[0].label;

  let rec = "";
  switch (label) {
    case "Plastic":
      rec = "Nhựa có thể tái chế! Rửa sạch chai/lọ nhựa và bỏ vào thùng nhựa để bảo vệ môi trường.";
      break;
    case "Paper":
      rec = "Giấy vẫn hữu ích! Gấp hoặc bó giấy rồi bỏ vào thùng giấy tái chế để tạo sản phẩm mới.";
      break;
    case "Metal":
      rec = "Kim loại cũng quý giá! Dọn sạch và bỏ vào thùng kim loại để tiết kiệm tài nguyên.";
      break;
    case "Trash":
      rec = "Rác chung cần xử lý đúng cách. Bỏ vào thùng rác và hạn chế tạo thêm rác!";
      break;
    case "Cardboard":
      rec = "Bìa carton có thể tái sử dụng. Gấp gọn hộp và bỏ vào thùng tái chế.";
      break;
    case "Glass":
      rec = "Thủy tinh có giá trị tái chế! Rửa sạch và bỏ vào thùng thủy tinh.";
      break;
    default:
      rec = "Hãy kiểm tra loại rác trước khi bỏ, cùng nhau giữ môi trường sạch đẹp!";
  }

  document.getElementById("recommendation").innerText = `${label} → ${rec}`;

  classifyVideo();
}
