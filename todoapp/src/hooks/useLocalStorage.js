
import { useState  , useEffect} from "react";

 export function useLocalStorage(key, initialValue) {
  // 1️⃣ Get initial value from localStorage or fallback to initialValue
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });
    useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.error(error);
    }
  }, [key, storedValue]);

  // 3️⃣ Return state and setter function
  return [storedValue, setStoredValue];

}