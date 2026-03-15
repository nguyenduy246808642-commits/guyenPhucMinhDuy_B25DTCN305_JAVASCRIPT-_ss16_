let danhSachNhanVien = [];
let idTang = 1;
let dangSua = false;

let form = document.getElementById("formNhanVien");
let bang = document.getElementById("bangNhanVien");

let ten = document.getElementById("ten");
let ngaySinh = document.getElementById("ngaySinh");
let email = document.getElementById("email");
let diaChi = document.getElementById("diaChi");

let maNhanVien = document.getElementById("maNhanVien");

let nutHuy = document.getElementById("nutHuy");
let tieuDeForm = document.getElementById("tieuDeForm");
let nutSubmit = document.getElementById("nutSubmit");

let tongNhanVien = document.getElementById("tongNhanVien");


form.onsubmit = function(e) {
    e.preventDefault();

    let hoTen = ten.value.trim();
    let ns = ngaySinh.value;
    let mail = email.value.trim();
    let dc = diaChi.value.trim();

    if (hoTen === "" || ns === "" || mail === "" || dc === "") {
        alert("Không được để trống");
        return;
    }

    let regex = /^\S+@\S+\.\S+$/;

    if (!regex.test(mail)) {
        alert("Email không hợp lệ");
        return;
    }

    if (dangSua === false) {

        let nv = {
            id: idTang,
            ten: hoTen,
            ngaySinh: ns,
            email: mail,
            diaChi: dc
        };

        idTang++;

        danhSachNhanVien.push(nv);

    } else {

        let id = maNhanVien.value;

        for (let i = 0; i < danhSachNhanVien.length; i++) {

            if (danhSachNhanVien[i].id == id) {

                danhSachNhanVien[i].ten = hoTen;
                danhSachNhanVien[i].ngaySinh = ns;
                danhSachNhanVien[i].email = mail;
                danhSachNhanVien[i].diaChi = dc;

                break;
            }
        }

        dangSua = false;

        tieuDeForm.innerText = "Thêm Nhân Viên Mới";
        nutSubmit.innerText = "Thêm Nhân Viên";
        nutHuy.style.display = "none";
    }

    form.reset();
    render();
};

function render() {

    bang.innerHTML = "";

    for (let i = 0; i < danhSachNhanVien.length; i++) {

        let nv = danhSachNhanVien[i];

        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${nv.id}</td>
            <td>${nv.ten}</td>
            <td>${formatNgay(nv.ngaySinh)}</td>
            <td>${nv.email}</td>
            <td>${nv.diaChi}</td>
            <td>
                <button onclick="suaNhanVien(${nv.id})">Sửa</button>
                <button onclick="xoaNhanVien(${nv.id})">Xóa</button>
            </td>
        `;

        bang.appendChild(tr);
    }

    tongNhanVien.innerText = danhSachNhanVien.length;
}

function formatNgay(date) {

    let d = new Date(date);

    let day = ("0" + d.getDate()).slice(-2);
    let month = ("0" + (d.getMonth() + 1)).slice(-2);
    let year = d.getFullYear();

    return day + "/" + month + "/" + year;
}

function suaNhanVien(id) {

    for (let i = 0; i < danhSachNhanVien.length; i++) {

        if (danhSachNhanVien[i].id === id) {

            let nv = danhSachNhanVien[i];

            ten.value = nv.ten;
            ngaySinh.value = nv.ngaySinh;
            email.value = nv.email;
            diaChi.value = nv.diaChi;

            maNhanVien.value = nv.id;

            break;
        }
    }

    dangSua = true;

    tieuDeForm.innerText = "Chỉnh Sửa Nhân Viên";
    nutSubmit.innerText = "Cập Nhật";
    nutHuy.style.display = "inline";

    window.scrollTo(0, 0);
}

function xoaNhanVien(id) {

    let tenNV = "";

    for (let i = 0; i < danhSachNhanVien.length; i++) {

        if (danhSachNhanVien[i].id === id) {
            tenNV = danhSachNhanVien[i].ten;
        }
    }

    let xacNhan = confirm("Xóa nhân viên " + tenNV + " ?");

    if (xacNhan === false) return;

    for (let i = 0; i < danhSachNhanVien.length; i++) {

        if (danhSachNhanVien[i].id === id) {

            danhSachNhanVien.splice(i, 1);
            break;
        }
    }

    render();
}

nutHuy.onclick = function () {

    form.reset();

    dangSua = false;

    tieuDeForm.innerText = "Thêm Nhân Viên Mới";
    nutSubmit.innerText = "Thêm Nhân Viên";

    nutHuy.style.display = "none";
};