import React, { useState } from 'react';
import axios from 'axios';

const OrderDetailModal = ({ order, onClose, onStatusChange }) => {
    if (!order) return null;
    console.log('Chi tiết đơn hàng:', order);

    const [currentStatus, setCurrentStatus] = useState(order.order_status); // Trạng thái hiện tại
    const isProcessed = currentStatus === 'Đã xử lý'; // Kiểm tra nếu đã xử lý

    const handleStatusChange = async () => {
        // Chỉ cho phép thay đổi trạng thái nếu chưa xử lý
        if (isProcessed) return;

        const newStatus = currentStatus === 'Đang xử lý' ? 'Đã xử lý' : 'Đang xử lý';

        try {
            const response = await axios.put(`http://localhost:3000/api/don_hang/update-status`, {
                orderId: order.id,
                newStatus: newStatus
            });

            // Nếu thành công
            setCurrentStatus(newStatus);

            if (onStatusChange) {
                onStatusChange(order.id, newStatus);
            }

            console.log('Cập nhật trạng thái thành công:', response.data);
        } catch (error) {
            if (error.response) {
                console.error(`Failed to update status (HTTP ${error.response.status}):`, error.response.data);
                alert(`Không thể cập nhật trạng thái! Server trả về lỗi: ${error.response.data}`);
            } else if (error.request) {
                console.error('Lỗi mạng hoặc server không phản hồi:', error.request);
                alert('Đã xảy ra lỗi mạng hoặc server không phản hồi!');
            } else {
                console.error('Lỗi khi gọi API cập nhật trạng thái:', error.message);
                alert('Đã xảy ra lỗi khi gọi API!');
            }
        }
    };

    return (
        <div className="modal detail-order open">
            <div className="modal-container">
                <h3 className="modal-container-title">CHI TIẾT ĐƠN HÀNG</h3>
                <button className="modal-close" onClick={onClose}>
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <div className="modal-detail-order">
                    <div className="modal-detail-left">
                        <div className="order-item-group">
                            {Array.isArray(order.items) && order.items.length > 0 ? (
                                order.items.map((item, index) => (
                                    <div className="order-product" key={index}>
                                        <div className="order-product-left">
                                            <img src={'http://localhost:3000' + item.image} alt={item.name} />
                                            <div className="order-product-info">
                                                <h4>{item.name}</h4>
                                                <p className="order-product-note">
                                                    <i className="fa-solid fa-pen"></i> {item.note || 'Không có ghi chú'}
                                                </p>
                                                <p className="order-product-quantity">SL: {item.quantity}</p>
                                            </div>
                                        </div>
                                        <div className="order-product-right">
                                            <div className="order-product-price">
                                                <span className="order-product-current-price">{Number(item.price).toLocaleString()} ₫</span>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p>Không có sản phẩm nào trong đơn hàng này.</p>
                            )}
                        </div>
                    </div>

                    <div className="modal-detail-right">
                        <ul className="detail-order-group">
                            <li className="detail-order-item">
                                <span className="detail-order-item-left">
                                    <i className="fa-solid fa-calendar-days"></i> Ngày đặt hàng
                                </span>
                                <span className="detail-order-item-right">{new Date(order.order_created_at).toLocaleDateString()}</span>
                            </li>
                            <li className="detail-order-item">
                                <span className="detail-order-item-left">
                                    <i className="fa-solid fa-truck"></i> Hình thức giao
                                </span>
                                <span className="detail-order-item-right">{order.delivery_type}</span>
                            </li>
                            <li className="detail-order-item">
                                <span className="detail-order-item-left">
                                    <i className="fa-solid fa-person"></i> Người nhận
                                </span>
                                <span className="detail-order-item-right">{order.client_name}</span>
                            </li>
                            <li className="detail-order-item">
                                <span className="detail-order-item-left">
                                    <i className="fa-solid fa-phone"></i> Số điện thoại
                                </span>
                                <span className="detail-order-item-right">{order.client_phone}</span>
                            </li>
                            <li className="detail-order-item tb">
                                <span className="detail-order-item-left">
                                    <i className="fa-solid fa-clock"></i> Thời gian giao
                                </span>
                                <p className="detail-order-item-b">{order.delivery_type}</p>
                            </li>
                            <li className="detail-order-item tb">
                                <span className="detail-order-item-t">
                                    <i className="fa-solid fa-location-dot"></i> Địa chỉ nhận
                                </span>
                                <p className="detail-order-item-b">{order.client_address}</p>
                            </li>
                            <li className="detail-order-item tb">
                                <span className="detail-order-item-t">
                                    <i className="fa-solid fa-note-sticky"></i> Ghi chú
                                </span>
                                <p className="detail-order-item-b">{order.note || 'Không có ghi chú'}</p>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="modal-detail-bottom">
                    <div className="modal-detail-bottom-left">
                        <div className="price-total">
                            <span className="thanhtien">Thành tiền</span>
                            <span className="price">{Number(order.total_price).toLocaleString()} ₫</span>
                        </div>
                    </div>
                    <div className="modal-detail-bottom-right">
                        <button
                            className={`modal-detail-btn ${isProcessed ? 'btn-processed' : 'btn-daxuly'}`}
                            onClick={handleStatusChange}
                            disabled={isProcessed} // Vô hiệu hóa nút nếu đã xử lý
                        >
                            {isProcessed ? 'Đã xử lý' : 'Đang xử lý'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OrderDetailModal;
