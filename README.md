# Simple CV formatter

This is a simple CV formatter using [Astro](https://astro.build/), [React](https://react.dev/) and [Tailwind](https://tailwindcss.com/)

You can just fork or download this repository and just change the variables of `./pages/index.astro` to reflect your own

```typescript
const firstName = "John";
const lastName = "Doe";

const addresses: AddressGridPropsType = {
  mobile: { number: "555 555 5555", extension: "1" },
  email: { address: "mail@mail.com" },
  websiteMap: {
    Github: "https://github.com/user/",
    StackOverflow: "https://stackoverflow.com/users/1111111/",
  },
};

const employmentList: Array<Employment> = [
  {
    from: "August 2025",
    employer: "Employer 2",
    position: "Short description of position 2",
    details: ["Responsibility 1", "Responsibility 2", "Some task"],
  },
  {
    from: "July 2025",
    to: "August 2025",
    employer: "Employer 1",
    position: "Short description of position 1",
    details: ["Responsibility 1", "Responsibility 2", "Some task"],
  },
];

const educationList: Array<Education> = [
  {
    from: "May 2025",
    to: "June 2025",
    degree: "MEng in Software Engineering",
    university: "University Name",
    years: [
      ["First Year", ["Course 1", "Course 2", "Project 1"]],
      ["Last Year", ["Course 3", "Course 4", "Project 2"]],
    ],
  },
  {
    from: "April 2025",
    to: "May 2025",
    degree: "BEng in Software Engineering",
    university: "University Name",
  },
];

const references: Array<Reference> = [
  {
    name: "Ref 1",
    organization: "Org",
    position: "CEO",
    telephone: "+1 555 5555",
    email: "email@email.com",
  },
  {
    name: "Ref 2",
    organization: "Org 2",
    telephone: "+1 555 5556",
    email: "email2@email.com",
  },
];
```

You can also use custom rows like the ones show below, which also accept tailwind classes:

```html
<SegmentHeaderRow title="Other skills" />
<SegmentInfoRow>
    <h4 slot="info" class="font-bold">Area 1</h4>
    <p slot="details">Skill 1, Skill 2, Skill 3</p>
</SegmentInfoRow>
<SegmentInfoRow>
    <h4 slot="info" class="font-bold">Area 2</h4>
    <p slot="details">Skill 4, Skill 5</p>
</SegmentInfoRow>
<RowGap />
<SegmentHeaderRow title="Languages" />
<SegmentInfoRow>
    <h4 slot="info" class="font-bold">English</h4>
    <p slot="details">Level 5</p>
</SegmentInfoRow>
```