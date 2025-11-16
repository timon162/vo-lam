import { defineConfig } from "vite";
import laravel from "laravel-vite-plugin";
import fs from "fs-extra";
import { viteObfuscateFile } from "vite-plugin-obfuscator"; // Import plugin
import obfuscator from "rollup-plugin-obfuscator";
import path from "path";

const folder = {
    src: "resources/", // source files
    src_assets: "resources/", // source assets files
    dist: "public/", // build files
    dist_assets: "public/build/", //build assets files
};

export default defineConfig({
    build: {
        rtl: true,
        outDir: "public/build/",
        cssCodeSplit: true,
        minify: "terser",
        terserOptions: {
            compress: {
                drop_console: true,
                drop_debugger: true,
            },
            format: {
                comments: false,
            },
        },
        rollupOptions: {
            input: {
                blueTheme: "resources/sass/blue-theme.scss",
                borderedTheme: "resources/sass/bordered-theme.scss",
                darkTheme: "resources/sass/dark-theme.scss",
                main: "resources/sass/main.scss",
                responsive: "resources/sass/responsive.scss",
                semiDark: "resources/sass/semi-dark.scss",
                style: "resources/sass/style.scss",
                app: "resources/js/app.js",

                // Đăng nhập
                login: "resources/js/modules/auth/login.js",

                // Cơ cấu tổ chức modules
                "co-cau-to-chuc-chuc-vu":
                    "resources/js/modules/co-cau-to-chuc/chuc-vu.js",
                "co-cau-to-chuc-nhan-su":
                    "resources/js/modules/co-cau-to-chuc/nhan-su.js",
                "co-cau-to-chuc-chi-nhanh":
                    "resources/js/modules/co-cau-to-chuc/chi-nhanh.js",
                "co-cau-to-chuc-nhom-phan-quyen":
                    "resources/js/modules/co-cau-to-chuc/nhom-phan-quyen.js",
                "co-cau-to-chuc-phan-quyen-user":
                    "resources/js/modules/co-cau-to-chuc/phan-quyen-user.js",
                "co-cau-to-chuc-phong-ban":
                    "resources/js/modules/co-cau-to-chuc/phong-ban.js",
                "co-cau-to-chuc-tai-khoan":
                    "resources/js/modules/co-cau-to-chuc/tai-khoan.js",

                // Danh mục modules
                "danh-muc-nhom-khach-hang":
                    "resources/js/modules/danh-muc/nhom-khach-hang.js",
                "danh-muc-loai-khach-hang":
                    "resources/js/modules/danh-muc/loai-khach-hang.js",
                "danh-muc-trang-thai-khach-hang":
                    "resources/js/modules/danh-muc/trang-thai-khach-hang.js",
                "danh-muc-nguon-khach-hang":
                    "resources/js/modules/danh-muc/nguon-khach-hang.js",
                "danh-muc-nguoi-ky-duyet":
                    "resources/js/modules/danh-muc/nguoi-ky-duyet.js",
                "danh-muc-loai-tien-te":
                    "resources/js/modules/danh-muc/loai-tien-te.js",

                // Quản lý bán hàng modules
                "quan-ly-ban-hang-danh-sach-khach-hang":
                    "resources/js/modules/quan-ly-ban-hang/danh-sach-khach-hang.js",
                "quan-ly-ban-hang-tao-don-hang":
                    "resources/js/modules/quan-ly-ban-hang/tao-don-hang.js",
                "quan-ly-ban-hang-chi-tiet-don-hang":
                    "resources/js/modules/quan-ly-ban-hang/chi-tiet-don-hang.js",
                "quan-ly-ban-hang-employee-permission":
                    "resources/js/modules/quan-ly-ban-hang/employee-permission.js",

                // Quản lý sản phẩm modules
                "quan-ly-san-pham-quan-ly-san-pham":
                    "resources/js/modules/quan-ly-san-pham/quan-ly-san-pham.js",
                "quan-ly-san-pham-nhom-san-pham":
                    "resources/js/modules/quan-ly-san-pham/nhom-san-pham.js",

                // Quản lý mua hàng modules
                "quan-ly-mua-hang-tao-nha-cung-cap":
                    "resources/js/modules/quan-ly-mua-hang/tao-nha-cung-cap.js",
                "quan-ly-mua-hang-xu-ly-don":
                    "resources/js/modules/quan-ly-mua-hang/xu-ly-don.js",
                "quan-ly-mua-hang-thong-ke-chi-phi-don":
                    "resources/js/modules/quan-ly-mua-hang/thong-ke-chi-phi-don.js",
                "quan-ly-mua-hang-ten-loai-phi":
                    "resources/js/modules/quan-ly-mua-hang/ten-loai-phi.js",

                // Hành chính HS modules
                "hanh-chinh-hs-bien-ban-ban-giao":
                    "resources/js/modules/hanh-chinh-hs/bien-ban-ban-giao.js",
                "hanh-chinh-hs-don-nghi-phep":
                    "resources/js/modules/hanh-chinh-hs/don-nghi-phep.js",
                "hanh-chinh-hs-don-nghi-viec":
                    "resources/js/modules/hanh-chinh-hs/don-nghi-viec.js",

                // Báo cáo modules
                "bao-cao-cong-no-nha-cung-cap":
                    "resources/js/modules/bao-cao/cong-no-nha-cung-cap.js",
                "bao-cao-cong-no-dai-ly":
                    "resources/js/modules/bao-cao/cong-no-dai-ly.js",
                "bao-cao-loi-nhuan-chi-tiet":
                    "resources/js/modules/bao-cao/loi-nhuan-chi-tiet.js",

                // Thu modules
                "thu-thu-dai-ly-khach-le":
                    "resources/js/modules/thu/thu-dai-ly-khach-le.js",
                "thu-ten-loai-thu": "resources/js/modules/thu/ten-loai-thu.js",

                // Chi modules
                "chi-quan-ly-chi": "resources/js/modules/chi/quan-ly-chi.js",
                "chi-ten-loai-chi": "resources/js/modules/chi/ten-loai-chi.js",
                "chi-de-xuat-chi": "resources/js/modules/chi/de-xuat-chi.js",

                // Kế toán modules
                "ke-toan-quy-dinh-cong":
                    "resources/js/modules/ke-toan/quy-dinh-cong.js",
                "ke-toan-bao-cao-tam-ung":
                    "resources/js/modules/ke-toan/bao-cao-tam-ung.js",
                "ke-toan-bao-cao-ngan-sach":
                    "resources/js/modules/ke-toan/bao-cao-ngan-sach.js",
                "ke-toan-bao-cao-loi-nhuan":
                    "resources/js/modules/ke-toan/bao-cao-loi-nhuan.js",
                "ke-toan-bao-cong-no":
                    "resources/js/modules/ke-toan/bao-cong-no.js",
                "ke-toan-quyet-toan-tam-ung":
                    "resources/js/modules/ke-toan/quyet-toan-tam-ung.js",
                "ke-toan-ten-loai-tien":
                    "resources/js/modules/ke-toan/ten-loai-tien.js",
                "ke-toan-quy-doi": "resources/js/modules/ke-toan/quy-doi.js",
                "ke-toan-tam-ung": "resources/js/modules/ke-toan/tam-ung.js",
                "ke-toan-tam-ung-employee-permission":
                    "resources/js/modules/ke-toan/tam-ung-employee-permission.js",

                tableSorter: "resources/js/utils/table-sorter.js",
                tableHover: "resources/js/table-hover.js",
                tableHoverCss: "resources/css/table-hover.css",

                mainJs: "resources/js/main.js",
            },
            output: {
                assetFileNames: (css) => {
                    if (css.name.split(".").pop() == "css") {
                        return "css/" + `[hash]-[hash]` + ".css";
                    } else {
                        return "icons/" + css.name;
                    }
                },
                entryFileNames: "js/[hash]-[hash].js",
                chunkFileNames: "js/[hash]-[hash].js",
                assetFileNames: (assetInfo) => {
                    if (assetInfo.name.endsWith(".css")) {
                        return "css/[hash]-[hash].css";
                    }
                    return "assets/[hash].[ext]";
                },
                // Tách các module thành chunks riêng
                manualChunks: {
                    vendor: ["jquery", "toastr", "sweetalert2"],
                },
            },
        },
    },
    plugins: [
        laravel({
            input: [
                "resources/sass/main.scss",
                "resources/sass/blue-theme.scss",
                "resources/sass/bordered-theme.scss",
                "resources/sass/dark-theme.scss",
                "resources/sass/responsive.scss",
                "resources/sass/semi-dark.scss",
                "resources/sass/style.scss",
                "resources/js/app.js",
                // Global styles and scripts
                "resources/css/table-hover.css",
                "resources/js/table-hover.js",
                // Utilities
                "resources/js/utils/table-sorter.js",
            ],
            refresh: true,
        }),
        viteObfuscateFile({
            global: true, // Mã hóa toàn bộ mã nguồn
            compact: true, // Cải thiện kích thước
            controlFlowFlattening: true, // Cải tiến làm phức tạp luồng điều khiển
            deadCodeInjection: true, // Tiêm mã chết
            stringArray: true, // Mã hóa chuỗi
            stringArrayEncoding: ["base64"], // Mã hóa chuỗi bằng base64
            transformObjectKeys: true, // Mã hóa các key trong đối tượng
            renameGlobals: false, // Không đổi tên biến global (có thể gây lỗi)
        }),
        obfuscator({
            compact: true,
            controlFlowFlattening: true,
            controlFlowFlatteningThreshold: 1,
            deadCodeInjection: true,
            deadCodeInjectionThreshold: 1,
            disableConsoleOutput: true,
            selfDefending: true,
            stringArray: true,
            stringArrayEncoding: ["base64"],
            stringArrayThreshold: 1,
            transformObjectKeys: true,
            renameGlobals: true,
        }),
        {
            name: "copy-assets",
            async writeBundle() {
                try {
                    // Copy images, json, fonts, and js
                    await Promise.all([
                        fs.copy(
                            folder.src_assets + "images",
                            folder.dist_assets + "images"
                        ),
                        fs.copy(
                            folder.src_assets + "fonts",
                            folder.dist_assets + "fonts"
                        ),
                        ...[
                            "js/bootstrap.bundle.min.js",
                            "js/bootstrap.bundle.min.js.map",
                            "js/dashboard1.js",
                            "js/dashboard2.js",
                            "js/data-widgets.js",
                            "js/index.js",
                            "js/index2.js",
                            "js/jquery.min.js",
                            "js/pace.min.js",
                        ].map((file) =>
                            fs.copy(
                                folder.src_assets + file,
                                folder.dist_assets + file
                            )
                        ),
                        fs.copy(
                            folder.src_assets + "css",
                            folder.dist_assets + "css"
                        ),
                        fs.copy(
                            folder.src_assets + "plugins",
                            folder.dist_assets + "plugins"
                        ),
                    ]);
                } catch (error) {
                    console.error("Error copying assets:", error);
                }
            },
        },
    ],
    resolve: {
        alias: {
            "~bootstrap": path.resolve(__dirname, "node_modules/bootstrap"),
            "@": path.resolve(__dirname, "resources/js"),
        },
    },
});
