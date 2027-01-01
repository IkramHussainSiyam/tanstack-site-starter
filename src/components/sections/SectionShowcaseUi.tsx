import coupleImage from "#/assets/images/couple-vertical.jpg?responsive";
import tssStarterImage from "#/assets/images/tss-starter-image.jpg?responsive";
import { Image } from "../media/Image";
import { Container } from "../structure/Container";
import { ContentWrap } from "../structure/ContentWrap";
import { Grid } from "../structure/Grid";
import { HStack } from "../structure/HStack";
import { Layout, LayoutColumn } from "../structure/Layout";
import { Section } from "../structure/Section";
import { Eyebrow } from "../typography/Eyebrow";
import { Heading } from "../typography/Heading";
import { List, ListItem } from "../typography/List";
import { Text } from "../typography/Text";
import { Alert, AlertDescription, AlertTitle } from "../ui/Alert";
import { Avatar, AvatarContent, AvatarDescription, AvatarImage, AvatarTitle } from "../ui/Avatar";
import { Badge, BadgeLink } from "../ui/Badge";
import { Breadcrumb, BreadcrumbItem } from "../ui/Breadcrumb";
import { Overlay } from "../ui/Overlay";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/Table";
import { LuCheck } from "react-icons/lu";

/**
 * Demos of the components that have no JavaScript: one block each, in the same layout as
 * `SectionShowcase`. Add the next one below the last.
 */
export function SectionShowcaseUi() {
  return (
    <Section>
      <Container variant="main" rowGap="10">
        <ContentWrap>
          <Eyebrow>Components</Eyebrow>
          <Heading as="h2" textStyle="h2">
            UI components
          </Heading>
          <Text as="p" textStyle="md" maxWidth="50ch">
            Plain HTML and CSS. They never need to hydrate.
          </Text>
        </ContentWrap>

        {/* Breadcrumb */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Breadcrumb
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              Shows where a page sits. The last item is the current page, so it isn&apos;t a link.
            </Text>
          </LayoutColumn>

          <LayoutColumn>
            <Breadcrumb>
              <BreadcrumbItem to="/">Home</BreadcrumbItem>
              <BreadcrumbItem to="/blogs">Blog</BreadcrumbItem>
              <BreadcrumbItem current>Prerender every page</BreadcrumbItem>
            </Breadcrumb>
          </LayoutColumn>
        </Layout>

        {/* Alert */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Alert
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              A message about the page or a form. Errors and warnings are read out by screen readers
              as soon as they appear.
            </Text>
          </LayoutColumn>

          <Grid variant="columns" colCount={{ base: 1 }} rowGap="4">
            {alerts.map((alert) => (
              <Alert key={alert.variant} variant={alert.variant}>
                <AlertTitle as="h4">{alert.title}</AlertTitle>
                <AlertDescription>{alert.text}</AlertDescription>
              </Alert>
            ))}
          </Grid>
        </Layout>

        {/* Badge */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Badge
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              Small labels. The last one is a badge that links to a page on this site.
            </Text>
          </LayoutColumn>

          <HStack as="ul" aria-label="Badges">
            <Badge as="li" variant="primary">
              New
            </Badge>
            <Badge as="li" variant="secondary">
              Guide
            </Badge>
            <li>
              <BadgeLink to="/blogs" variant="secondary">
                All posts
              </BadgeLink>
            </li>
          </HStack>
        </Layout>

        {/* Avatar */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Avatar
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              A photo with a name and a role, for authors, team members and testimonials.
            </Text>
          </LayoutColumn>

          <Grid variant="columns" colCount={{ base: 2, sm: 1 }} rowGap="6" colGap="6">
            <Avatar>
              <AvatarImage src={coupleImage} alt="" ratio="1x1" sizes="4rem" />
              <AvatarContent>
                <AvatarTitle as="h4">Sam Rivera</AvatarTitle>
                <AvatarDescription>Founder</AvatarDescription>
              </AvatarContent>
            </Avatar>

            <Avatar variant="small">
              <AvatarImage src={tssStarterImage} alt="" ratio="1x1" sizes="3rem" />
              <AvatarContent>
                <AvatarTitle as="h4">Alex Kim</AvatarTitle>
                <AvatarDescription>Designer</AvatarDescription>
              </AvatarContent>
            </Avatar>
          </Grid>
        </Layout>

        {/* List */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              List
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              A list with an icon in place of the bullet. Each item can have its own icon.
            </Text>
          </LayoutColumn>

          <List>
            <ListItem icon={<LuCheck />}>Every page prerendered to HTML</ListItem>
            <ListItem icon={<LuCheck />}>Images resized and compressed at build time</ListItem>
            <ListItem icon={<LuCheck />}>Fonts served from your own domain</ListItem>
          </List>
        </Layout>

        {/* Table */}
        <Layout variant="columns" ratio={[5, 7]} colGap="10">
          <LayoutColumn>
            <Heading as="h3" textStyle="h4">
              Table
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              Scrolls sideways on small screens. With a label, keyboard users can reach it and
              scroll it.
            </Text>
          </LayoutColumn>

          <Table label="Plans">
            <TableCaption>Prices per month, without tax.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Plan</TableHead>
                <TableHead>Pages</TableHead>
                <TableHead align="end">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plans.map((plan) => (
                <TableRow key={plan.name}>
                  <TableCell>{plan.name}</TableCell>
                  <TableCell>{plan.pages}</TableCell>
                  <TableCell align="end">{plan.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Layout>
      </Container>

      {/* Overlay: darkens a background image so the text on it stays readable */}
      <Section
        theme="dark"
        spaceTop="lg"
        spaceBottom="lg"
        backgroundSlot={
          <>
            <Image src={coupleImage} alt="" fill position={{ y: 30 }} />
            <Overlay strength={50} />
          </>
        }>
        <Container variant="main">
          <ContentWrap>
            <Heading as="h3" textStyle="h3">
              Overlay
            </Heading>
            <Text as="p" textStyle="md" maxWidth="40ch">
              A dark layer over the section&apos;s background photo keeps this text readable.
            </Text>
          </ContentWrap>
        </Container>
      </Section>
    </Section>
  );
}

const alerts = [
  { variant: "success", title: "Message sent", text: "We'll reply within two working days." },
  { variant: "info", title: "Heads up", text: "The office is closed on public holidays." },
  { variant: "warning", title: "Check your email", text: "It doesn't look like a full address." },
  { variant: "error", title: "Not sent", text: "Something went wrong. Please try again." },
] as const;

const plans = [
  { name: "Starter", pages: "Up to 5", price: "£49" },
  { name: "Business", pages: "Up to 20", price: "£129" },
  { name: "Custom", pages: "Any", price: "Let's talk" },
];
