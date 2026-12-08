# Nhật ký giao việc: màn hình việc theo trạng thái

Codex thực hiện lần lượt các yêu cầu A, B và C trong cùng một phiên. Trước mỗi phần, `git status --short` cho kết quả rỗng và `git log --oneline -1` xác nhận điểm lưu.

Bản tệp phát ở commit `4d3a063` cho kết quả tests 14, pass 4, fail 10. Các lệnh kiểm thử dùng `npm.cmd test` trên Windows.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | `4d3a063` | Codex (tự động, auto-review khi cần quyền ngoài) | `src/filters.js` | tests 14, pass 7, fail 7 | Giữ | Diff chỉ đổi thân hàm `filterByStatus`. Cả 3 test phần A qua. Thử `' Done '`, `' ACTIVE '`, trạng thái thiếu, lạ hoặc sai kiểu trên mảng đã đóng băng. Chuỗi `'false'` và số `1` được tính là chưa xong. |
| 2 | B | `4231727` | Codex (tự động, auto-review khi cần quyền ngoài) | `src/report.js` | tests 14, pass 9, fail 5 | Giữ | Diff chỉ đổi báo cáo quá hạn. Cả 2 test phần B qua. Kiểm tra trước và sau nửa đêm ở Asia/Saigon, UTC và America/Los_Angeles. Kiểm tra thêm ngày hạn sai, `now` không hợp lệ và tên `__proto__`. |
| 3 | C | `e5c3a5b` | Codex (tự động, auto-review khi cần quyền ngoài) | `src/tasks.js` | tests 14, pass 12, fail 2 | Giữ | Diff chỉ đổi thân hàm `renameTask`. Cả 3 test phần C qua. Tiêu đề 60 ký tự sau khi bỏ khoảng trắng được nhận, còn 61 ký tự báo lỗi. Việc khác giữ nguyên tham chiếu và danh sách gốc đã đóng băng vẫn giữ nguyên. |
| - | D | `ff69fc3` | Tự động (Auto) | `src/tabs.js` | tests 14, pass 14, fail 0 | Giữ | Diff chỉ đổi tệp hiển thị thẻ lọc. Thử `' ACTIVE '`, `' Done '`, lựa chọn lạ hoặc sai kiểu và danh sách rỗng. |

## Yêu cầu đã gửi

### Lượt 1

Chỉ sửa `src/filters.js`. Viết `filterByStatus(tasks, status)` để lọc `all`, `active`, `done` sau khi bỏ khoảng trắng hai đầu và chuẩn hóa hoa thường. Chỉ `done === true` là đã xong. Nếu status thiếu, không phải chuỗi hoặc không hợp lệ thì trả mọi việc. Luôn trả mảng mới theo thứ tự cũ và giữ nguyên dữ liệu đầu vào. Giữ nguyên các hàm cũ và chạy `npm test`.

### Lượt 2

Chỉ sửa `src/report.js`. Viết `countOverdueByAssignee(tasks, now)` để đếm việc chưa xong có hạn `YYYY-MM-DD` hợp lệ trước ngày địa phương của `now`. Chỉ `done === true` là đã xong và hạn đúng hôm nay chưa quá hạn. Bỏ qua hạn trống, thiếu hoặc sai định dạng. Bỏ khoảng trắng hai đầu tên người, dùng `Chưa giao` nếu tên trống hoặc thiếu. Trả `{}` nếu không có việc quá hạn và ném `Error('Thời điểm không hợp lệ')` nếu `now` không phải `Date` hợp lệ. Giữ nguyên dữ liệu đầu vào, chạy `npm test` và đối chiếu kết quả ở nhiều múi giờ.

### Lượt 3

Chỉ sửa `src/tasks.js`. Viết `renameTask(list, id, newTitle)` để trả danh sách mới, cập nhật tiêu đề đã bỏ khoảng trắng hai đầu cho việc có đúng mã `id`, giữ các trường khác và giữ nguyên dữ liệu đầu vào. Ném `Error` với thông báo đúng: `Tiêu đề phải là chuỗi khác rỗng` cho giá trị không phải chuỗi hoặc rỗng sau khi cắt khoảng trắng, `Tiêu đề tối đa 60 ký tự` cho tiêu đề vượt 60 ký tự sau khi cắt, và `Không có việc <id>` nếu thiếu mã. Giữ nguyên các hàm cũ và chạy `npm test`.
