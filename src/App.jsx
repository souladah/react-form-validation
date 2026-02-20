import { useState } from 'react';

function App() {

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    cpassword: '',
    occupation: '',
    gender: '',
    languages: [],
    bio: '',
    dob: '',
    appointment: '',
    favColor: '#000000',
    age: '',
    rating: 50,
    subscribe: false,
    file: null
  });

  const [formError, setFormError] = useState({});

  const onChangeHandler = (event) => {
    const { name, value, checked, files, type } = event.target;

    if (type === 'checkbox' && name === 'languages') {
      let copy = { ...formData };
      if (checked) copy.languages.push(value);
      else copy.languages = copy.languages.filter(el => el !== value);
      setFormData(copy);
    } else if (type === 'checkbox' ) {
      setFormData({ ...formData, [name]: checked });
    } else if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else if (type === 'range') {
      setFormData({ ...formData, [name]: Number(value) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  }

  const validateForm = () => {
    let err = {};
    if (!formData.username) err.username = 'Username required!';
    if (!formData.email) {
      err.email = 'Email required!';
    } else {
      const regex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
      if (!regex.test(formData.email)) err.email = 'Email not valid!';
    }
    if (!formData.password || !formData.cpassword) {
      err.password = 'Password and Confirm Password required!';
    } else if (formData.password !== formData.cpassword) {
      err.password = 'Password not matched!';
    } else if (formData.password.length < 6) {
      err.password = 'Password should be greater than 6 characters!';
    }
    if (!formData.occupation) err.occupation = 'Occupation required!';
    if (!formData.gender) err.gender = 'Gender required!';
    if (formData.languages.length < 1) err.languages = 'At least one language required!';
    setFormError(err);
    return Object.keys(err).length === 0;
  }

  const onSubmitHandler = (event) => {
    event.preventDefault();
    if (validateForm()) {
      alert('Form Submitted Successfully!');
      console.log('Form Data:', formData);
    } else {
      alert('Form has errors!');
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form onSubmit={onSubmitHandler} className="bg-white p-8 rounded-lg shadow-md w-full max-w-lg space-y-4">

        <h2 className="text-2xl font-bold mb-6 text-center">Ultimate Registration Form</h2>

        {/* Username */}
        <div>
          <label className="block font-medium mb-1">Username</label>
          <input
            name="username"
            value={formData.username}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formError.username && <p className="text-red-500 text-sm mt-1">{formError.username}</p>}
        </div>

        {/* Email */}
        <div>
          <label className="block font-medium mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formError.email && <p className="text-red-500 text-sm mt-1">{formError.email}</p>}
        </div>

        {/* Password & Confirm */}
        <div>
          <label className="block font-medium mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Confirm Password</label>
          <input
            type="password"
            name="cpassword"
            value={formData.cpassword}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {formError.password && <p className="text-red-500 text-sm mt-1">{formError.password}</p>}
        </div>

        {/* Textarea */}
        <div>
          <label className="block font-medium mb-1">Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
        </div>

        {/* Select */}
        <div>
          <label className="block font-medium mb-1">Occupation</label>
          <select
            name="occupation"
            value={formData.occupation}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select</option>
            <option value="student">Student</option>
            <option value="employee">Employee</option>
            <option value="other">Other</option>
          </select>
          {formError.occupation && <p className="text-red-500 text-sm mt-1">{formError.occupation}</p>}
        </div>

        {/* Radio */}
        <div>
          <label className="block font-medium mb-1">Gender</label>
          <div className="flex gap-4">
            {['male','female','other'].map(g => (
              <label key={g} className="flex items-center gap-1">
                <input
                  type="radio"
                  name="gender"
                  value={g}
                  checked={formData.gender === g}
                  onChange={onChangeHandler}
                  className="form-radio h-4 w-4 text-blue-500"
                />
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </label>
            ))}
          </div>
          {formError.gender && <p className="text-red-500 text-sm mt-1">{formError.gender}</p>}
        </div>

        {/* Checkbox */}
        <div>
          <label className="block font-medium mb-1">Languages</label>
          <div className="flex gap-4">
            {['html','css','javascript'].map(lang => (
              <label key={lang} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  name="languages"
                  value={lang}
                  checked={formData.languages.includes(lang)}
                  onChange={onChangeHandler}
                  className="form-checkbox h-4 w-4 text-blue-500"
                />
                {lang.toUpperCase()}
              </label>
            ))}
          </div>
          {formError.languages && <p className="text-red-500 text-sm mt-1">{formError.languages}</p>}
        </div>

        {/* Date */}
        <div>
          <label className="block font-medium mb-1">Date of Birth</label>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block font-medium mb-1">Appointment Time</label>
          <input
            type="time"
            name="appointment"
            value={formData.appointment}
            onChange={onChangeHandler}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Color */}
        <div>
          <label className="block font-medium mb-1">Favorite Color</label>
          <input
            type="color"
            name="favColor"
            value={formData.favColor}
            onChange={onChangeHandler}
            className="w-12 h-12 border border-gray-300 rounded"
          />
        </div>

        {/* Number */}
        <div>
          <label className="block font-medium mb-1">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={onChangeHandler}
            min={0}
            max={120}
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Range */}
        <div>
          <label className="block font-medium mb-1">Rating ({formData.rating})</label>
          <input
            type="range"
            name="rating"
            min={0}
            max={100}
            value={formData.rating}
            onChange={onChangeHandler}
            className="w-full"
          />
        </div>

        {/* Switch */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={onChangeHandler}
            className="form-checkbox h-5 w-5 text-blue-500"
          />
          <span>Subscribe to newsletter</span>
        </div>

        {/* File */}
        <div>
          <label className="block font-medium mb-1">Upload File</label>
          <input
            type="file"
            name="file"
            onChange={onChangeHandler}
            className="w-full"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded transition-colors"
        >
          Submit
        </button>

      </form>
    </div>
  );
}

export default App;
