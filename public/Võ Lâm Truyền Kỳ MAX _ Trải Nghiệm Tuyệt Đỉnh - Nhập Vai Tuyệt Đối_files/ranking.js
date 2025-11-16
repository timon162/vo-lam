// var data_group = 1;
// var windowWidth = $(window).outerWidth();

// jQuery(document).ready(function () {
//     var postData = "rank_type=getUserRanking";
//     var postData_server = "";
//     var faction_Id = "";
//     var tab_num = 0;
//     var postData_other = "";
//     $("#block-ranking").on("click", "#pagination li.prev a", function () {
//         if (data_group > 1) {
//             data_group--;
//             $(".pagination-container .pagination li.page").hide();
//             $(
//                 ".pagination-container .pagination li.group-page-" + data_group
//             ).show();
//             $("#pagination li.prev").removeClass("disabled");
//             $("#pagination li.next").removeClass("disabled");
//             if (data_group <= 1) {
//                 $("#pagination li.prev").addClass("disabled");
//             }
//         } else {
//             $("#pagination li.prev").addClass("disabled");
//         }
//         return false;
//     });

//     $("#block-ranking").on("click", "#pagination li.next a", function () {
//         if (data_group < 10) {
//             data_group++;
//             console.log(data_group);
//             $(".pagination-container .pagination li.page").hide();
//             $(
//                 ".pagination-container .pagination li.group-page-" + data_group
//             ).show();
//             $("#pagination li.next").removeClass("disabled");
//             $("#pagination li.prev").removeClass("disabled");
//             if (data_group >= 10) {
//                 $("#pagination li.prev").addClass("disabled");
//             }
//         } else {
//             $("#pagination li.next").addClass("disabled");
//         }
//         return false;
//     });

//     $("#block-ranking").on("click", "#pagination li.page a", function () {
//         var vnum = parseInt($(this).text());
//         $(".ranking-page").hide();
//         $(".page-" + vnum).show();
//         $("#pagination .page").removeClass("active");
//         $(this).parent().addClass("active");
//         return false;
//     });
//     if ($("#block-ranking").length > 0) {
//         var urlInput = $("#block-ranking").data("rel");
//         $("#block-ranking").on("click", ".rank_tab li a", function () {
//             var tab_ranking = $(this).attr("rel");

//             if ($(this).hasClass("off")) {
//                 return false;
//             }
//             if (tab_ranking != "") {
//                 postData = tab_ranking;
//             } else {
//                 // postData = postData+"";
//                 return false;
//             }
//             jQuery.ajax({
//                 type: "POST",
//                 url: urlInput,
//                 data: postData,
//                 beforeSend: function () {
//                     // setting a timeout
//                     $("#block-ranking").html(
//                         "<div style='padding-top: 150px; padding-left: 48%;'> <img src='//img.zing.vn/products/vltkm/skin-2016/images/loading.gif' /> <p>Loading...</p> </div>"
//                     );
//                 },
//                 success: function (data) {
//                     $("#block-ranking").html(data);
//                     $(".ranking-page").hide();
//                     $(".page-1").show();
//                 },
//                 error: function (msg) {},
//             });
//             return false;
//         });

//         $("#block-ranking").on("change", "#classSelect", function () {
//             faction_id = $(this).val();
//             console.log(faction_id);
//             if (faction_id != "") {
//                 postData_other = "&class_id=" + faction_id;
//             } else {
//                 postData_other = "&class_id=" + 0;
//             }
//             if (faction_id > 0) {
//                 $(".rank_tab li a").removeClass("active");
//                 $(".rank_tab li a").eq(2).addClass("active");
//             }
//             jQuery.ajax({
//                 type: "POST",
//                 url: urlInput,
//                 data: postData + postData_other + postData_server,
//                 beforeSend: function () {
//                     // setting a timeout
//                     $("#block-ranking").html(
//                         "<div style='padding-top: 150px; padding-left: 48%;'> <img src='//img.zing.vn/products/vltkm/skin-2016/images/loading.gif' /> <p>Loading...</p> </div>"
//                     );
//                 },
//                 success: function (data) {
//                     $("#block-ranking").html(data);
//                     $(".ranking-page").hide();
//                     $(".page-1").show();
//                 },
//                 error: function (msg) {},
//             });
//         });

//         $("#block-ranking").on("change", "#driveSelect", function () {
//             faction_id = $(this).val();
//             console.log(faction_id);
//             if (faction_id != "") {
//                 postData_other = "&drive_id=" + faction_id;
//             } else {
//                 postData_other = "&drive_id=" + 0;
//             }
//             if (faction_id > 0) {
//                 $(".rank_tab li a").removeClass("active");
//                 $(".rank_tab li a").eq(2).addClass("active");
//             }
//             jQuery.ajax({
//                 type: "POST",
//                 url: urlInput,
//                 data: postData + postData_other + postData_server,
//                 beforeSend: function () {
//                     // setting a timeout
//                     $("#block-ranking").html(
//                         "<div style='padding-top: 150px; padding-left: 48%;'> <img src='//img.zing.vn/products/vltkm/skin-2016/images/loading.gif' /> <p>Loading...</p> </div>"
//                     );
//                 },
//                 success: function (data) {
//                     $("#block-ranking").html(data);
//                     $(".ranking-page").hide();
//                     $(".page-1").show();
//                 },
//                 error: function (msg) {},
//             });
//         });

//         $("#block-ranking").on("change", "#swordSelect", function () {
//             faction_id = $(this).val();
//             console.log(faction_id);
//             if (faction_id != "") {
//                 postData_other = "&sword_id=" + faction_id;
//             } else {
//                 postData_other = "&sword_id=" + 0;
//             }
//             if (faction_id > 0) {
//                 $(".rank_tab li a").removeClass("active");
//                 $(".rank_tab li a").eq(2).addClass("active");
//             }
//             jQuery.ajax({
//                 type: "POST",
//                 url: urlInput,
//                 data: postData + postData_other + postData_server,
//                 beforeSend: function () {
//                     // setting a timeout
//                     $("#block-ranking").html(
//                         "<div style='padding-top: 150px; padding-left: 48%;'> <img src='//img.zing.vn/products/vltkm/skin-2016/images/loading.gif' /> <p>Loading...</p> </div>"
//                     );
//                 },
//                 success: function (data) {
//                     $("#block-ranking").html(data);
//                     $(".ranking-page").hide();
//                     $(".page-1").show();
//                 },
//                 error: function (msg) {},
//             });
//         });

//         $("#block-ranking").on("change", "#heroSelect", function () {
//             faction_id = $(this).val();
//             console.log(faction_id);
//             if (faction_id != "") {
//                 postData_other = "&hero_id=" + faction_id;
//             } else {
//                 postData_other = "&hero_id=" + 0;
//             }
//             if (faction_id > 0) {
//                 $(".rank_tab li a").removeClass("active");
//                 $(".rank_tab li a").eq(2).addClass("active");
//             }
//             jQuery.ajax({
//                 type: "POST",
//                 url: urlInput,
//                 data: postData + postData_other + postData_server,
//                 beforeSend: function () {
//                     // setting a timeout
//                     $("#block-ranking").html(
//                         "<div style='padding-top: 150px; padding-left: 48%;'> <img src='//img.zing.vn/products/vltkm/skin-2016/images/loading.gif' /> <p>Loading...</p> </div>"
//                     );
//                 },
//                 success: function (data) {
//                     $("#block-ranking").html(data);
//                     $(".ranking-page").hide();
//                     $(".page-1").show();
//                 },
//                 error: function (msg) {},
//             });
//         });

//         $("#block-ranking").on("change", "#serverSelect", function () {
//             var serverid = $(this).val();
//             if (serverid != "") {
//                 postData_server = "&server_id=" + serverid;
//             } else {
//                 postData_server = "";
//             }

//             jQuery.ajax({
//                 type: "POST",
//                 url: urlInput,
//                 data: postData + postData_other + postData_server,
//                 beforeSend: function () {
//                     // setting a timeout
//                     $("#block-ranking").html(
//                         "<div style='padding-top: 150px; padding-left: 48%;'> <img src='//img.zing.vn/products/vltkm/skin-2016/images/loading.gif' /> <p>Loading...</p> </div>"
//                     );
//                 },
//                 success: function (data) {
//                     $("#block-ranking").html(data);
//                     $(".ranking-page").hide();
//                     $(".page-1").show();
//                 },
//                 error: function (msg) {},
//             });
//         });
//         if (urlInput != undefined) {
//             jQuery.ajax({
//                 type: "POST",
//                 url: urlInput,
//                 data: postData,
//                 beforeSend: function () {
//                     // setting a timeout
//                     $("#block-ranking").html(
//                         "<div style='padding-top: 150px; padding-left: 48%;'> <img src='//img.zing.vn/products/vltkm/skin-2016/images/loading.gif' /> <p>Loading...</p> </div>"
//                     );
//                 },
//                 success: function (data) {
//                     $("#block-ranking").html(data);
//                     $(".ranking-page").hide();
//                     $(".page-1").show();
//                 },
//                 error: function (msg) {},
//             });
//         }
//     }
// });

// function cutStringTable() {
//     for (var i = 1; i < $("p.NhanVat").length; i++) {
//         $("p.NhanVat").eq(i).text($("p.NhanVat").eq(i).html().substring(0, 6));
//     }
// }

// function addClassTable() {
//     if (jQuery("#rankingResult").length > 0) {
//         for (var i = 0; i < jQuery("#rankingResult li p").length; i++) {
//             switch (i % 3) {
//                 case 0:
//                     jQuery("#rankingResult li p").eq(i).addClass("Hang");
//                     break;
//                 case 1:
//                     jQuery("#rankingResult li p").eq(i).addClass("NhanVat");
//                     break;
//                 case 2:
//                     jQuery("#rankingResult li p").eq(i).addClass("ThanhTich");
//                     break;
//             }
//         }
//     }
// }
