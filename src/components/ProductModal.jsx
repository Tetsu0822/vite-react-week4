function ProductModal({
    modalType,
    templateProduct,
    handleModelInputChange,
    handleModelImageChange,
    handleAddImage,
    handleRemoveImage,
    updateProduct,
    deleteProduct,
    closeProductModal,
    uploadImage,
}) {
    return (
        <>
        <div
            id="productModal"
            className="modal fade"
            tabIndex="-1"
            aria-labelledby="productModalLabel"
            aria-hidden="true"
            >
            <div className="modal-dialog modal-xl">
            <div className="modal-content border-0">
                <div className={`modal-header bg-${modalType === 'delete' ? 'danger' : 'dark'} text-white`}>
                <h5 id="productModalLabel" className="modal-title">
                    <span>{modalType === 'delete' ? '刪除' :
                    modalType === 'edit' ? '編輯' : '新增'}產品</span>
                </h5>
                <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    ></button>
                </div>
                {
                modalType === 'delete' ? (
                    <div className="modal-body">
                        <p>是否刪除
                        <span className="text-danger">
                            <strong>{templateProduct.title}</strong>
                        </span> 產品？</p>
                    </div>
                ) : (
                    <div className="modal-body">
                    <div className="row">
                    <div className="col-sm-4">
                        <div className="mb-3">
                            <label htmlFor="fileUpload" className="form-label">
                            上傳圖片
                            </label>
                            <input
                            className="form-control"
                            type="file"
                            name="fileUpload"
                            id="fileUpload"
                            accept=".jpg,.jpeg,.png"
                            onChange={(e) => uploadImage(e)}
                            />
                        </div>
                        <div className="mb-2">
                        <label htmlFor="imageUrl" className="form-label">
                            輸入主要圖片網址
                        </label>
                        <input
                            id="imageUrl"
                            type="url"
                            className="form-control"
                            placeholder="請輸入圖片網址"
                            value={templateProduct.imageUrl}
                            onChange={(e) => handleModelInputChange(e)}
                        />
                        {
                            templateProduct.imageUrl &&
                            <img src={templateProduct.imageUrl} alt="主要圖片" className="img-fluid" />
                        }
                        </div>
                        <div className="mb-2">
                        {
                            templateProduct.imagesUrl.map((url, index) => (
                            <div key={index} className="mb-3">
                                <label htmlFor="imageUrl" className="form-label">
                                輸入圖片網址
                                </label>
                                <input
                                type="url"
                                className="form-control"
                                placeholder={`請輸入圖片網址 ${index + 1}`}
                                value={url}
                                onChange={(e) => handleModelImageChange(index, e.target.value)}
                                />
                                {
                                url && (
                                    <img
                                    className="img-fluid"
                                    src={url}
                                    alt={`副圖${index + 1}`}
                                    />
                                )
                                }
                            </div>
                            ))
                        }
                        </div>
                        <div>
                        {
                            templateProduct.imagesUrl.length < 5 &&
                            templateProduct.imagesUrl[templateProduct.imagesUrl.length - 1] !== "" &&
                            <button className="btn btn-outline-primary btn-sm d-block w-100" onClick={() => handleAddImage()}>
                            新增圖片
                            </button>
                        }
                        </div>
                        <div>
                        {
                            templateProduct.imagesUrl.length >= 1 &&
                            <button className="btn btn-outline-danger btn-sm d-block w-100" onClick={() => handleRemoveImage()}>
                            刪除圖片
                            </button>
                        }
                        </div>
                    </div>
                    <div className="col-sm-8">
                        <div className="mb-3">
                        <label htmlFor="title" className="form-label">標題</label>
                        <input
                            id="title"
                            type="text"
                            className="form-control"
                            placeholder="請輸入標題"
                            value={templateProduct.title}
                            onChange={(e) => handleModelInputChange(e)}
                            />
                        </div>

                        <div className="row">
                        <div className="mb-3 col-md-6">
                            <label htmlFor="category" className="form-label">分類</label>
                            <input
                            id="category"
                            type="text"
                            className="form-control"
                            placeholder="請輸入分類"
                            value={templateProduct.category}
                            onChange={(e) => handleModelInputChange(e)}
                            />
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="unit" className="form-label">單位</label>
                            <input
                            id="unit"
                            type="text"
                            className="form-control"
                            placeholder="請輸入單位"
                            value={templateProduct.unit}
                            onChange={(e) => handleModelInputChange(e)}
                            />
                        </div>
                        </div>

                        <div className="row">
                        <div className="mb-3 col-md-6">
                            <label htmlFor="origin_price" className="form-label">原價</label>
                            <input
                            id="origin_price"
                            type="number"
                            min="0"
                            className="form-control"
                            placeholder="請輸入原價"
                            value={templateProduct.origin_price}
                            onChange={(e) => handleModelInputChange(e)}
                            />
                        </div>
                        <div className="mb-3 col-md-6">
                            <label htmlFor="price" className="form-label">售價</label>
                            <input
                            id="price"
                            type="number"
                            min="0"
                            className="form-control"
                            placeholder="請輸入售價"
                            value={templateProduct.price}
                            onChange={(e) => handleModelInputChange(e)}
                            />
                        </div>
                        </div>
                        <hr />

                        <div className="mb-3">
                        <label htmlFor="description" className="form-label">產品描述</label>
                        <textarea
                            id="description"
                            className="form-control"
                            placeholder="請輸入產品描述"
                            value={templateProduct.description}
                            onChange={(e) => handleModelInputChange(e)}
                            ></textarea>
                        </div>
                        <div className="mb-3">
                        <label htmlFor="content" className="form-label">說明內容</label>
                        <textarea
                            id="content"
                            className="form-control"
                            placeholder="請輸入說明內容"
                            value={templateProduct.content}
                            onChange={(e) => handleModelInputChange(e)}
                            ></textarea>
                        </div>
                        <div className="mb-3">
                        <div className="form-check">
                            <input
                            id="is_enabled"
                            className="form-check-input"
                            type="checkbox"
                            checked={Boolean(templateProduct.is_enabled)}
                            onChange={(e) => handleModelInputChange(e)}
                            />
                            <label className="form-check-label" htmlFor="is_enabled">
                            是否啟用
                            </label>
                        </div>
                        </div>
                    </div>
                    </div>
                </div>
                )
                }
                <div className="modal-footer">
                {
                    modalType === 'delete' ? (
                    <div className="modal-footer">
                        <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => deleteProduct(templateProduct.id)}
                        >
                        刪除
                        </button>
                    </div>
                    ) : (
                    <>
                        <button
                        type="button"
                        className="btn btn-outline-secondary"
                        data-bs-dismiss="modal"
                        onClick={() => closeProductModal()}
                        >
                        取消
                        </button>
                        <button
                        type="button"
                        className="btn btn-primary"
                        onClick={() => updateProduct(templateProduct.id)}>
                            確認
                        </button>
                    </>
                    )
                }

                </div>
            </div>
            </div>
        </div>
        </>
    )
}

export default ProductModal;