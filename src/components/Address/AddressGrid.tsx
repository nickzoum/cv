import { Fragment, useMemo } from "react";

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
    <address className="address-grid">
      <AddressValue
        label="Mobile"
        link={`tel:+${mobile.extension}${mobile.number}`}
        text={`(+${mobile.extension})${mobile.number}`}
      />
      <span className="address-grid__separator"></span>
      <AddressValue
        label="Email"
        link={`mailto:${email.address}`}
        text={email.address}
      />
      {websites.map(({ title, link }, index) => (
        <Fragment key={title}>
          {index % 2 === 1 ? (
            <span className="address-grid__separator"></span>
          ) : (
            <></>
          )}
          <AddressValue label={title} link={link} text={link} key={title} />
        </Fragment>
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
    <p className="address-grid__value">
      {label}:
      <a href={link} rel="me" className="pl-2">
        {text}
      </a>
    </p>
  );
}
