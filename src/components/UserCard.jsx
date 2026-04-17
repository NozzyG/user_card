function UserCard({ img, name, title, job }) {
    return (
        <div>
            <div className="bg-[#FCF2E5] w-full  max-w-[338px] px-6 pt-6 h-[416px] flex flex-col items-center gap-3">
                <img className="w-full max-w-[252px]" src={img} alt="" />
                <p className="text-[18px] font-black">{name}</p>
                <div className="flex flex-col items-center">
                    <p className="text-[14px] font-normal">{title}</p>
                    <p className="text-[14px] font-normal">{job}</p>
                </div>
            </div>
        </div>
    )
}

export default UserCard