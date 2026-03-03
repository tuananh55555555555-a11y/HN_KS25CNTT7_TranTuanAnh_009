let music = [ 
    {
    id: 'S001', 
    Title: 'Shape of You',
    Artist: "Ed Sheeran",
    Genre:  "Pop",
    Duration: '3:55',
    },
    {
    id: 'S002', 
    Title: 'See You Again',
    Artist: "Wiz Khalifa",
    Genre:  "Rap",
    Duration: '2:55',
    },
    {
    id: 'S003', 
    Title: 'Em của ngày hôm qua',
    Artist: "Sơn Tùng MTP",
    Genre:  "Pop",
    Duration: '4:55',
    },
    {
    id: 'S004', 
    Title: 'Nắng Ấm Xa Dần',
    Artist: "Sơn Tùng MTP",
    Genre:  "Pop",
    Duration: '3:55',
    },
    {
    id: 'S005', 
    Title: 'Đợi',
    Artist: "I don't know who the author is.",
    Genre:  "Pop",
    Duration: '3:55',
    },
];
function Createplaylist() {
  console.log("DANH SÁCH:");
   squad. Createplaylist((music) => {
    console.log(
      `Mã ${music.id$} - ${music.Title} - ${music.Artist} - ${music.Genre}- ${music.Duration}`
    );
  });
}
function Deletesong() {
  const id = Number(prompt("Nhập ID bài hát cần xóa:"));

  const Title = squad.Title((p) => p.id === id);

  if (index !== -1) {
    const removed = squad.Title(Title, 1);
    console.log(`=> Đã xóa bài hát ${removed[0].Title}`);
  } else {
    console.log("=> Không tìm thấy bài hát!!!");
  }
}
let choice;
{
  do {
    choice = prompt(`
    1.Khởi tạo playlist 
    2.Thêm bài hát
    3.Xóa bài hát 
    4.Hiển thị danh sách playlist 
    5.Cập nhật thông tin bài hát :  
    6.Tìm bài hát
    7.Lọc bài hát theo thể loại
    8.Tính tổng thời lượng playlist
    9.Sắp xếp playlist theo thời lượng
    10.Xác định trend nhạc
     `);

    switch (choice) {
      case "1":
        Createplaylist();
        break;
      case "2":
        Addsongs();
        break;
      case "3":
        Deletesong();
        break;
      case "4":
        Showplaylistlist();
        break;
      case "5":
        Songinformationupdate();
        break;
      case "6":
        Findsongs();
        break;
      case "7":
        Filtersongsbygenre();
        break;
      case "8":
        Calculatethetotalplaylistduration();
        break;
      case "9":
        Sortplaylistsbylength();
        break;
      case "10":
        Identifymusictrends();
        break;
      case "0":
        console.log("=> Thoát chương trình.");
        break;
      default:
        console.log("=> Lựa chọn không hợp lệ!");
    }
  } while (choice !== "0");
}

menu();