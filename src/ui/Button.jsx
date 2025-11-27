import { Link } from "react-router-dom"

export const Button = ({children,disabled,to,type,onClick}) => {

    const base ="bg-yellow-400 text-sm disabled:cursor-not-allowed disabled:bg-slate-400 active:bg-yellow-400 focus:ring-offset-2 uppercase focus:ring  focus:ring-yellow-300 font-semibold focus:outline-none duration-3000 text-stone-800 transition-colors hover:bg-yellow-300 rounded-full inline-block  tracking-wide"
  const styles={
    round:base+"px-2.5 py-1 sm:px-3.5 sm:py-2 text-sm",
    primary:base + "px-3 py-3 sm:px-6 sm:py-4",
    small:base + " px-4 py-2 md:px-5 md:py-2.5 text-xs",
    secondary:    " px-4 py-2  md:px-5 md:py-2.5 text-sm border-2 border-stone-200 disabled:cursor-not-allowed disabled:bg-slate-400 active:bg-stone-400 focus:ring-offset-2 uppercase focus:ring  focus:ring-stone-300 font-semibold focus:outline-none duration-3000 text-stone-800 transition-colors hover:bg-stone-300 rounded-full inline-block text-stone-800 tracking-wide"
  }
  if(to){
    return <Link className={styles[type]} to={to}>{children}</Link>
  }
  if(onClick){
    return  <button  disabled={disabled} onClick={onClick} className={styles[type]}>{children}</button>
  }
  return (
 <button disabled={disabled} className={styles[type]}>{children}</button>
  )
}
