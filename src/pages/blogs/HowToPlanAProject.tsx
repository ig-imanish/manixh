import BlogLayoutContainer from '../../components/blogs/BlogLayoutContainer';
import {
  BlogTitle,
  BlogHeader,
  BlogDesc,
  BlogParagraph,
  WhiteBoldHighlight,
  CustomColorHighlight,
  NormalHighlight,
  BlogTip,
  BlogUnorderedList,
  BlogCodeBlock,
  BlogAuthor,
  BlogLink,
} from '../../components/blogs/components';

export default function HowToPlanAProject() {
  return (
    <BlogLayoutContainer>
      <BlogTitle>How to Plan a Project: A-to-Z</BlogTitle>

      <BlogHeader>Common question:</BlogHeader>
      <BlogDesc>
        "Why plan a project? Just get the idea, open VS Code, and start coding!"
      </BlogDesc>

      <BlogParagraph>
        Really? Sure, if your "project" is just another{' '}
        <WhiteBoldHighlight>To-Do List</WhiteBoldHighlight> or{' '}
        <NormalHighlight>console.log("Hello World")</NormalHighlight>{' '}
        masterpiece. 😏
      </BlogParagraph>

      <BlogParagraph>
        Most beginners (aka{' '}
        <WhiteBoldHighlight>VS Code Warriors</WhiteBoldHighlight>) jump straight
        into coding, skip planning, and then—boom—get stuck, burnt out, or ghost
        their repo halfway. Meanwhile, experienced devs actually plan before
        typing a single line.
      </BlogParagraph>

      <BlogParagraph>
        So… what do <WhiteBoldHighlight>you</WhiteBoldHighlight> want to be? A
        <CustomColorHighlight color="#4ade80">pro dev</CustomColorHighlight> or
        a
        <CustomColorHighlight color="#ef4444">
          beginner forever
        </CustomColorHighlight>
        ? Your call. (But if you picked "beginner forever," you can stop reading
        right now.)
      </BlogParagraph>

      <BlogHeader>Step 1: Decide and Explore Your Project Idea</BlogHeader>

      <BlogParagraph>
        The first step is to{' '}
        <WhiteBoldHighlight>pick your project</WhiteBoldHighlight>. You'll find
        a million project ideas online on{' '}
        <NormalHighlight>"Build a CRUD app."</NormalHighlight>
        But please, for the love of code, try something more creative.
      </BlogParagraph>

      <BlogTip>
        Think <WhiteBoldHighlight>beyond</WhiteBoldHighlight> CRUD. Create a
        project where you can showcase your maximum potential.
      </BlogTip>

      <BlogParagraph>
        Once you've picked an idea, stalk (uh… I mean,{' '}
        <WhiteBoldHighlight>research</WhiteBoldHighlight>) similar projects
        online. You'll find:
      </BlogParagraph>

      <BlogUnorderedList
        items={['Extra feature ideas to add', 'Common mistakes to avoid']}
      />

      <BlogHeader>Step 2: Pick Your Tech Stack & Tools</BlogHeader>

      <BlogParagraph>
        Now comes the fun part - choosing your stack. You can go with whatever
        makes you happy (or whatever your gf says you.{' '}
        <CustomColorHighlight color="#ef4444">
          oops sry i forgot you don't have
        </CustomColorHighlight>
        ).
      </BlogParagraph>

      <BlogParagraph>Some recommendations:</BlogParagraph>

      <BlogUnorderedList
        items={[
          <>
            <WhiteBoldHighlight>Auth:</WhiteBoldHighlight> Clerk, Firebase (I've
            never used Firebase for auth, but people seem to love it 🤷‍♂️)
          </>,
          <>
            <WhiteBoldHighlight>Database:</WhiteBoldHighlight> MongoDB for NoSQL
            or{' '}
            <BlogLink href="https://neon.tech" external>
              Neon.tech
            </BlogLink>{' '}
            for SQL - if you want to make your project live and don't want to
            self-host.
          </>,
        ]}
      />

      <BlogParagraph>
        Just don't spend 3 days deciding between
        <CustomColorHighlight color="#4ade80">React</CustomColorHighlight>, Vue,
        Nextjs and Angular. Pick one and move on.
      </BlogParagraph>

      <BlogHeader>Step 3: Document Your Project</BlogHeader>

      <BlogParagraph>Yes, documentation. Don't roll your eyes.</BlogParagraph>

      <BlogParagraph>
        Download <WhiteBoldHighlight>Notion</WhiteBoldHighlight>, create a page,
        and write down:
      </BlogParagraph>

      <BlogUnorderedList
        items={[
          "Your project's purpose",
          'Key features',
          'All pages and their components',
        ]}
      />

      <BlogParagraph>
        Basically, everything you'll forget two weeks later.
      </BlogParagraph>

      <BlogHeader>Step 4: Plan Your Project Architecture</BlogHeader>

      <BlogParagraph>
        Use tools like{' '}
        <BlogLink href="https://excalidraw.com/" external>
          Excalidraw
        </BlogLink>{' '}
        or{' '}
        <BlogLink href="https://app.eraser.io/" external>
          Eraser.io
        </BlogLink>{' '}
        to sketch your architecture.
      </BlogParagraph>

      <BlogParagraph>Create:</BlogParagraph>

      <BlogUnorderedList
        items={[
          'Entity relationship flow',
          'Component hierarchy',
          'Page wireframes',
        ]}
      />

      <BlogParagraph>
        The goal: know{' '}
        <WhiteBoldHighlight>how everything connects</WhiteBoldHighlight> before
        you touch your keyboard.
      </BlogParagraph>

      <BlogHeader>Step 5: Design a Prototype (Optional but kool)</BlogHeader>

      <BlogParagraph>
        Use <WhiteBoldHighlight>Figma</WhiteBoldHighlight> to design a simple
        UI. Don't go full Dribbble, minimal is fine :)
      </BlogParagraph>

      <BlogParagraph>
        If you're lazy like me ;) you can skip Figma and "design while coding."
        (Just don't tell your designer friends. They'll judge you.)
      </BlogParagraph>

      <BlogHeader>Step 6: Choose Backend / Frontend</BlogHeader>

      <BlogParagraph>
        Again! your call. But personally, I suggest starting with{' '}
        <WhiteBoldHighlight>backend first</WhiteBoldHighlight>.
      </BlogParagraph>

      <BlogParagraph>
        Here's a <WhiteBoldHighlight>response format</WhiteBoldHighlight> I
        personally like:
      </BlogParagraph>

      <BlogCodeBlock
        language="json"
        code={`{
  "isSuccess": true,
  "message": "Success!",
  "data": {
    "id": 123,
    "username": "alice87"
  },
  "timestamp": "2025-08-02T11:30:00Z"
}`}
      />

      <BlogParagraph>and for failure:</BlogParagraph>

      <BlogCodeBlock
        language="json"
        code={`{
  "isSuccess": false,
  "message": "Something went wrong!",
  "data": null,
  "timestamp": "2025-08-02T11:30:00Z"
}`}
      />

      <BlogParagraph>
        Once your backend works, create a file named{' '}
        <NormalHighlight>API_DOCS.md</NormalHighlight> - Document all your
        endpoints, requests, and responses like a responsible adult developer™.
      </BlogParagraph>

      <BlogParagraph>
        Then move to the frontend and connect your API. Boom - project done! 🎉
      </BlogParagraph>

      <BlogHeader>Step 7: Testing ("Important!")</BlogHeader>

      <BlogParagraph>Ready to test? Great. Where should we test?</BlogParagraph>

      <BlogAuthor>"In production, of course!" 😎</BlogAuthor>
    </BlogLayoutContainer>
  );
}
