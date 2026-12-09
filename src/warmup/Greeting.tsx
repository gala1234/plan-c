type Props = {
  name: string;
  surname: string;
  address?: string;
};

export const PrintName = (props: Props) => {
  const { name, surname, address } = props;

  return (
    <div>
      <p>{name}</p>
      <p>{surname}</p>
      {address && <p>{address}</p>}
    </div>
  );
};
