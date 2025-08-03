import { useMemo } from "react";

export type AddressGridPropsType = {
  mobile: {
    number: string;
    extension: string;
  };
  email: {
    address: string;
  };
  websiteMap: Record<string, string>;
};

export function AddressGrid({
  mobile,
  email,
  websiteMap,
}: AddressGridPropsType) {
  const websites = useMemo(
    () => Object.entries(websiteMap).map(([title, link]) => ({ title, link })),
    [websiteMap],
  );

  return (
    <address>
      <AddressValue
        label="Mobile"
        link={`tel:+${mobile.extension}${mobile.number}`}
        text={`(+${mobile.extension})${mobile.number}`}
      />
      <AddressValue
        label="Email"
        link={`mailto:${email.address}`}
        text={email.address}
      />
      {websites.map(({ title, link }) => (
        <AddressValue label={title} link={link} text={link} key={title} />
      ))}
    </address>
  );
}

type AddressValuePropsType = {
  label: string;
  link: string;
  text: string;
};

function AddressValue({ label, link, text }: AddressValuePropsType) {
  return (
    <p>
      {label}:
      <a href={link} rel="me">
        {text}
      </a>
    </p>
  );
}
