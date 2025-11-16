// const USER_INDEX_URL = ;
url = "";
$urlCN = CA_NHAN_URL;
$urlBH = BANG_HOI_URL;
$urlMP = MON_PHAI_URL;
$urlP_MP = POST_MON_PHAI_URL;
$urlP_MC = POST_MAY_CHU_URL;
$ten = "";
$hinh = "";
cap = 0;
$binh_giap = 0;
may_chu = 0;

$.ajax({
    url: $urlCN,
    method: "GET",
    dataType: "json",
    success: function (res) {
        var htmlNumber = "";
        var html = "";
        res.sort((a, b) => b.binh_giap - a.binh_giap);
        res.slice(0, 10).forEach((item, key) => {
            html += `<li class="ranking-page page-1">
                    <span>${key + 1}</span>
                        <span><img
                            src="${item.img_mon_phai}">${item.ten}</span>
                        <span>${item.cap}</span>
                    <span>${item.binh_giap}</span>
                    <span>${item.ten_may_chu}</span>
                </li>`;
        });
        $("#id_rank_result__body").html(html);

        $munberList = res.length / 10;
        res.slice(0, Math.ceil($munberList)).forEach((item, key) => {
            htmlNumber += `<li class="page group-page-1" value="${
                key + 1
            }"><a href="#">${key + 1}</a>
                                    </li>`;
        });
        $("#pagination").html(htmlNumber);
        $(".group-page-1").on("click", function (e) {
            e.preventDefault();
            var html = "";
            var startNumber = ($(this).val() - 1) * 10;
            var totalNumber = $(this).val() * 10;
            res.slice(startNumber, totalNumber).forEach((item, key) => {
                html += `<li class="ranking-page page-1">
                    <span>${key + startNumber + 1}</span>
                        <span><img
                            src="${item.img_mon_phai}">${item.ten}</span>
                        <span>${item.cap}</span>
                    <span>${item.binh_giap}</span>
                    <span>${item.ten_may_chu}</span>
                </li>`;
            });
            $("#id_rank_result__body").html(html);
        });
    },
    error: function (msg) {},
});

$(".li_item").on("click", function (e) {
    e.preventDefault();
    if ($(this).attr("value") == "CN" || $(this).attr("value") == "DH") {
        $url = $urlCN;
        $ten = "ten";
        $hinh = "img_mon_phai";
        $statusImg = "flex";
        $cap = "cap";
        $binh_giap = "binh_giap";
        $ten_may_chu = "ten_may_chu";
    } else if ($(this).attr("value") == "BH") {
        $url = $urlBH;
        $ten = "ten_bang_hoi";
        $hinh = "";
        $statusImg = "none";
        $cap = "ten";
        $binh_giap = "tong_binh_giap";
        $ten_may_chu = "ten_may_chu";
    } else if ($(this).attr("value") == "MP") {
        $url = $urlMP;
        $ten = "ten";
        $hinh = "img_mon_phai";
        $statusImg = "flex";
        $cap = "cap";
        $binh_giap = "binh_giap";
        $ten_may_chu = "ten_may_chu";
    }
    $.ajax({
        url: $url,
        method: "GET",
        dataType: "json",
        success: function (res) {
            var htmlNumber = "";
            var html = "";
            res.sort((a, b) => b[$binh_giap] - a[$binh_giap]);
            res.slice(0, 10).forEach((item, key) => {
                html += `<li class="ranking-page page-1">
                    <span>${key + 1}</span>
                        <span><img
                            src="${
                                item[$hinh]
                            }" style="display: ${$statusImg}">${
                    item[$ten]
                }</span>
                    <span>${item[$cap]}</span>
                    <span>${item[$binh_giap]}</span>
                    <span>${item[$ten_may_chu]}</span>
                </li>`;
            });
            $("#id_rank_result__body").html(html);

            $munberList = res.length / 10;
            res.slice(0, Math.ceil($munberList)).forEach((item, key) => {
                htmlNumber += `<li class="page group-page-1" value="${
                    key + 1
                }"><a href="#">${key + 1}</a>
                                    </li>`;
            });
            $("#pagination").html(htmlNumber);
            $(".group-page-1").on("click", function (e) {
                e.preventDefault();
                var html = "";
                var startNumber = ($(this).val() - 1) * 10;
                var totalNumber = $(this).val() * 10;
                res.slice(startNumber, totalNumber).forEach((item, key) => {
                    html += `<li class="ranking-page page-1">
                    <span>${key + startNumber + 1}</span>
                        <span><img
                            src="${
                                item[$hinh]
                            }" style="display: ${$statusImg}">${
                        item[$ten]
                    }</span>
                    <span>${item[$cap]}</span>
                    <span>${item[$binh_giap]}</span>
                    <span>${item[$ten_may_chu]}</span>
                </li>`;
                });
                $("#id_rank_result__body").html(html);
            });
        },
        error: function (msg) {},
    });
});

$("#classSelect").on("change", function (e) {
    e.preventDefault();
    $postData = {
        id_mon_phai: $(this).val(),
    };
    console.log($postData);
    $.ajax({
        url: $urlP_MP,
        method: "POST",
        data: $postData,
        headers: {
            "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
        },
        success: function (res) {
            var htmlNumber = "";
            var html = "";
            res.sort((a, b) => b.binh_giap - a.binh_giap);
            res.slice(0, 10).forEach((item, key) => {
                html += `<li class="ranking-page page-1">
                    <span>${key + 1}</span>
                        <span><img
                            src="${item.img_mon_phai}">${item.ten}</span>
                    <span>${item.cap}</span>
                    <span>${item.binh_giap}</span>
                    <span>${item.ten_may_chu}</span>
                </li>`;
            });
            $("#id_rank_result__body").html(html);

            $(".group-page-1").on("click", function (es) {
                es.preventDefault();
                var html = "";
                var startNumber = ($(this).val() - 1) * 10;
                var totalNumber = $(this).val() * 10;
                res.slice(startNumber, totalNumber).forEach((item, key) => {
                    html += `<li class="ranking-page page-1">
                    <span>${key + startNumber + 1}</span>
                        <span><img
                            src="${item.img_mon_phai}">${item.ten}</span>
                    <span>${item.cap}</span>
                    <span>${item.binh_giap}</span>
                    <span>${item.ten_may_chu}</span>
                </li>`;
                });
                $("#id_rank_result__body").html(html);
            });

            $munberList = res.length / 10;
            res.slice(0, Math.ceil($munberList)).forEach((item, key) => {
                htmlNumber += `<li class="page group-page-1" value="${
                    key + 1
                }"><a href="#">${key + 1}</a>
                                    </li>`;
            });
            $("#pagination").html(htmlNumber);
        },
        error: function (err) {
            console.log("error:", err.responseText);
        },
    });
});

$("#serverSelect").on("change", function (e) {
    e.preventDefault();
    $postData = {
        id_may_chu: $(this).val(),
    };
    console.log($postData);
    $.ajax({
        url: $urlP_MC,
        method: "POST",
        data: $postData,
        headers: {
            "X-CSRF-TOKEN": $('meta[name="csrf-token"]').attr("content"),
        },
        success: function (res) {
            var htmlNumber = "";
            var html = "";
            res.sort((a, b) => b.binh_giap - a.binh_giap);
            res.slice(0, 10).forEach((item, key) => {
                html += `<li class="ranking-page page-1">
                    <span>${key + 1}</span>
                        <span><img
                            src="${item.img_mon_phai}">${item.ten}</span>
                    <span>${item.cap}</span>
                    <span>${item.binh_giap}</span>
                    <span>${item.ten_may_chu}</span>
                </li>`;
            });
            $("#id_rank_result__body").html(html);

            $(".group-page-1").on("click", function (es) {
                es.preventDefault();
                var html = "";
                var startNumber = ($(this).val() - 1) * 10;
                var totalNumber = $(this).val() * 10;
                res.slice(startNumber, totalNumber).forEach((item, key) => {
                    html += `<li class="ranking-page page-1">
                    <span>${key + startNumber + 1}</span>
                        <span><img
                            src="${item.img_mon_phai}">${item.ten}</span>
                    <span>${item.cap}</span>
                    <span>${item.binh_giap}</span>
                    <span>${item.ten_may_chu}</span>
                </li>`;
                });
                $("#id_rank_result__body").html(html);
            });

            $munberList = res.length / 10;
            res.slice(0, Math.ceil($munberList)).forEach((item, key) => {
                htmlNumber += `<li class="page group-page-1" value="${
                    key + 1
                }"><a href="#">${key + 1}</a>
                                    </li>`;
            });
            $("#pagination").html(htmlNumber);
        },
        error: function (err) {
            console.log("error:", err.responseText);
        },
    });
});
