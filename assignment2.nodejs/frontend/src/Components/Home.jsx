export default function Home(){
    return(
        <>
        <h1>Work with OS</h1>
        <span id="os-info">{text}</span><br></br>
        <button onclick={handleClick}>Free Memory</button>
        <button onclick={handleClick}>Total Memory</button>
        <button onclick={handleClick}>CPU Arch</button>
        <button onclick={handleClick}>User Info</button>
        </>
    );
}