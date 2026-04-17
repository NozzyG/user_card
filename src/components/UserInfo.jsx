function UserInfo({ image, title, definition }) {
    return (
        <div>
            <div className="bg-white py-5 px-4 flex flex-col gap-4">
                <img className="w-[260px]" src={image} alt="" />
                <p className="text-[#009AF0] font-semibold text-[16px] w-[260px]">{title}</p>
                <p className="text-[#1E1E1E] text-[14px] w-[260px]">{definition}</p>
                <div>
                    <button className="cursor-pointer bg-[#009AF0] text-white font-semibold text-[14px] px-5 py-2 rounded-lg">Read Now</button>
                </div>
            </div>
        </div>
    )
}

export default UserInfo