import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { getUsers } from '../../features/Users/UsersApi';

const Users = () => {
  const dispatch = useDispatch();
  const allUsers = useSelector((state) => state.users || []);
//   const isLoading = useSelector((state) => state.students.isLoading);

  console.log(allUsers);

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  return (
    <div>
      <h2>Users</h2>
    </div>
  );
};

export default Users;