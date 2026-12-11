import { memo,useRef } from "react"


  const Counts = () => {
    const renderCount = useRef(0);
    console.log(renderCount);

    return(
        <div className="mt fonst-display text-center">
            <p className="">
                Nothinh changed here till it change a ny componet or props:
                <span className="">{renderCount.current++} time(s)</span>
            </p>
        </div>
    );
};

export default memo(Counts);