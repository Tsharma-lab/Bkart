import axios from "axios";

export const addprod = async () => {



    const [name, setName] = useState("");
    const [brand, setBrand] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState("");
    const [loading, setLoading] = useState(false);


    const handleimage = (e) => {
        const file = e.target.files[0]
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const submithandler = async (e) => {
        e.preventDefault();
        const formData = new FormData();

        formData.append("name", name);
        formData.append("brand", brand);
        formData.append("category", category);
        formData.append("price", price);
        formData.append("stock", stock);
        formData.append("description", description);
        formData.append("image", image);

        try {
            setLoading(true);
            const { data } = await axios.post("http://localhost:5000/api/v1/product/create", formData);
            console.log(data);
            if (data.success) {
                alert("Product Added Successfully");
            }

        } catch (error) {

            console.log(error);
        }
        finally {
            setLoading(false);
        }
    };

};