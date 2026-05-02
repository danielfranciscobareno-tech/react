const Lista = () => {
    const items = ['curso de react', 'curso de javascript', 'curso de node'];
    return (
        <ul>
            {items.map((item) => (
                <li key={item}>{item}</li>
            ))}
        </ul>
    );

}
export default Lista;
