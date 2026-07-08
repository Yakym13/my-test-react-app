import { useState } from 'react';
import { register } from '../../services/api.ts';

interface FormData {
    name: string;
    email: string;
    age: string;
    password: string;
}

const Register = () => {

    const [form, setForm] = useState<FormData>({
        name: '',
        email: '',
        age: '',
        password: ''
    });

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {

        setForm({
            ...form,
            [event.target.name]: event.target.value
        });

    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {

        event.preventDefault();

        const result = await register({
            ...form,
            age: Number(form.age)
        });

        console.log(result);

    };

    return(

        <form onSubmit={handleSubmit}>

            <h2>Реєстрація</h2>

            <input
                name="name"
                placeholder="Ім'я"
                onChange={handleChange}
                required
            />

            <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                required
            />

            <input
                type="number"
                name="age"
                placeholder="Вік"
                onChange={handleChange}
                required
            />

            <input
                type="password"
                name="password"
                placeholder="Пароль"
                onChange={handleChange}
                required
            />

            <button>
                Зареєструватися
            </button>

        </form>

    );

};

export default Register;