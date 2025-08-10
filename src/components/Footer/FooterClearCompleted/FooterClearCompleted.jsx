

export default function FooterClearCompleted({children, onClick}) {

    return(
       <div className="clear-complete">
         <button 
            className="cta clear-complete-cta"
            onClick={onClick}
        >
            {children}
        </button>
       </div>
    )
}