import './form.css'
function form(){
    function wyslij(e){
        const tytul = e.get("title")
        const gatunek = e.get("genre")
        console.log("{tytul: " + tytul + ", gatunek: " + gatunek + "}")
    }
    return(
        <>
        <form action={wyslij}>
            <label>Tytuł filmu</label>
            <input type="text" name="title" className='form-control' />
            <label>Rodzaj</label>
            <select name="genre" className='form-control'>
                <option ></option>
                <option value="akcja">Sensacyjny</option>
                <option value="komedia">Komedia</option>
                <option value="horror">Horror</option>
                <option value="dramat">Dramat</option>
            </select>
            <button type="submit" className='btn btn-primary'>Dodaj </button>
        </form>
        </>
    )

}

export default form;