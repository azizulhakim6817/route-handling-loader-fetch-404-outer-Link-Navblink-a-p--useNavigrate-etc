1. ➡️ তাই { index: true, Component: Home } মানে হচ্ছে:
   "যখন ইউজার / route এ আসবে, তখন Home component ডিফল্ট হিসেবে দেখাবে।"

### 2. 👉 <Outlet> কী?

<Outlet> হলো react-router-dom এর একটা placeholder component।
যেখানে <Outlet> থাকবে, সেখানে parent route এর children route গুলো render হবে।

উদাহরণ:

ধরি আপনার routes এ আছে:

```js
{
path: "/",
Component: Root,
children: [
{ index: true, Component: Home },
{ path: "mobiles", Component: Mobiles },
{ path: "laptop", Component: Laptops },
],
}
```

এখানে parent route হলো Root।
এখন Root.jsx ফাইলটা হতে পারে এমনঃ

```js
import { Outlet, Link } from "react-router-dom";

export default function Root() {
  return (
    <div>
      <h1>Welcome to My Shop</h1>
      <nav>
        <Link to="/">Home</Link> | <Link to="/mobiles">Mobiles</Link> |{" "}
        <Link to="/laptop">Laptops</Link>
      </nav>

      {/* 👇 এখানে children routes render হবে */}
      <Outlet />
    </div>
  );
}
```

কী হচ্ছে এখানে?---------------------------------------------------
/ এ গেলে → Root render হবে
এবং <Outlet /> এর জায়গায় Home component বসবে।

/mobiles এ গেলে → Root render হবে
এবং <Outlet /> এর জায়গায় Mobiles component বসবে।

/laptop এ গেলে → Root render হবে
এবং <Outlet /> এর জায়গায় Laptops component বসবে।

সহজভাবে:------------------------------------------------------------
<Outlet> হচ্ছে "children route render করার দরজা"।
Root বা Layout component এর ভেতরে যেখানে <Outlet> রাখবেন, সেখানেই nested route গুলো বসবে।

### 3. a, Link, Nablink

1. <a href="/">Home</a>

2. <Link href="/about">About</Link>

3. <NavLink to="/">Home</NavLink>
   className
   Classes are automatically applied to NavLink that correspond to the state.

a.active {
color: red;
}
a.pending {
color: blue;
}
a.transitioning {
view-transition-name: my-transition;
}

### 4 Data loading------------------

1. Route Folder---- loader data
   {
   path: "users",
   loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
   Component: User,
   },
1. const users = useLoaderData();
   console.log(users);

1. user page --> user details page button --->
   <Link to={`/users/${id}`}>User Details</Link>

## 2. Route Folder----- <Suspens></Suspens> data-----------------------------

```js
   {
   path: "users2",
   element: (
   <Suspense fallback={<span>Loading...</span>}>
   <Users2 userPromise={userPromise}></Users2>
   </Suspense>
   ),
   },

   ----> props -> ({userPromise})
   ----> const users = use(userPromise)
```

## 3. useNavigrate()-------------------------

const navigrate = useNavigate();
const handleClick = () => {
//navigrate(`/posts/${id}`);
//navigrate("/users");
};

{/_ <Link to={`/posts/${id}`}>Post Details</Link> _/}
<button onClick={handleClick}>Post Details</button>

---

```js
import { useNavigate } from "react-router";

function SomeComponent() {
  let navigate = useNavigate();
  return <button onClick={() => navigate(-1)}>Go Back</button>;
}
```

3. privious link back --->

```js
const navigrate = useNavigate();
<button
  onClick={() => {
    navigrate(-1);
  }}
>
  Go Back
</button>;
```

## 4 useNavigration()------------------------

🔎 useNavigation কী করে?
এটা React Router v6.4+ এর Data Router API এর অংশ।
এটা দিয়ে আপনি navigation এর state (idle / loading / submitting) track করতে পারবেন।
অর্থাৎ, যখন route change হচ্ছে বা form submit হচ্ছে তখন loading state check করতে পারবেন।

✅ Example:
import { useNavigation } from "react-router-dom";

export default function MyComponent() {
const navigation = useNavigation();

return (

<div>
{navigation.state === "loading" ? (
<p>Loading...</p>
) : (
<p>Content Loaded ✅</p>
)}
</div>
);
}

🔎 navigation.state এর মান হতে পারে:
"idle" → কিছু হচ্ছে না (ডিফল্ট অবস্থা)
"loading" → নতুন route load হচ্ছে
"submitting" → form submission চলছে

1. const navigation = useNavigation();
   {navigation.state === "loading" && <span>Loading...</span>}

### 5. 404 page ----------------------------------

```js
{
path: "\*",
//element: <h1>404 Pages</h1>,
//element: <NotFound></NotFound>
Component: NotFound,
},
```

### reate --> Navigrate() ------------------

```js
import { Navigate } from "react-router";
const [visitHome, setVisitHome] = useState(false);
if (visitHome) {
  return <Navigate to="/"></Navigate>;
}

<button onClick={() => setVisitHome(true)}>Visit Home</button>;
```

### 6 useLocation()------------------------------

```js
import { useLocation } from "react-router-dom";

const MyComponent = () => {
  const location = useLocation();

  console.log(location);

  return (
    <div>
      <h3>Current Path: {location.pathname}</h3>
      <p>Search Query: {location.search}</p>
      <p>Hash: {location.hash}</p>
    </div>
  );
};

export default MyComponent;

🔎 location object এ কী থাকে?

যেমন ধরুন আপনি /users/5?sort=asc#info এ গেছেন:

{
  pathname: "/users/5",   // path
  search: "?sort=asc",    // query string
  hash: "#info",          // hash fragment
  state: null,            // navigate এর সময় data পাঠালে এখানে থাকবে
  key: "abc123"           // unique key (প্রতি location change এ নতুন হয়)
}
```
