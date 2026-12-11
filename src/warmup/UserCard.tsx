type UserCardProps = {
  name: string;
  age: number;
  email?: string;
};

export const UserCard = (props: UserCardProps) => {
  const { name, age, email } = props;

  return (
    <div>
      <p>{name}</p>
      <p>{age}</p>
      {email && <p>{email}</p>}
    </div>
  );
};
