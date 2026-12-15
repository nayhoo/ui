import { Accordion } from "@/components/accordion";
import { AspectRatio } from "@/components/aspect-ratio";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Checkbox } from "@/components/checkbox";
import { Container } from "@/components/container";
import { Dialog } from "@/components/dialog";
import { DropdownMenu } from "@/components/dropdown-menu";
import { Form } from "@/components/form";
import { Heading } from "@/components/heading";
import { IconButton } from "@/components/icon-button";
import { Image } from "@/components/image";
import { Link } from "@/components/link";
import { NavigationMenu } from "@/components/navigation-menu";
import { Popover } from "@/components/popover";
import { RadioGroup } from "@/components/radio-group";
import { Select } from "@/components/select";
import { Separator } from "@/components/separator";
import { Skeleton } from "@/components/skeleton";
import { Spinner } from "@/components/spinner";
import { Switch } from "@/components/switch";
import { Text } from "@/components/text";
import { TextField } from "@/components/text-field";
import { Tooltip } from "@/components/tooltip";
import swampJPG from "@/stories/static/DSC00030.JPG";
import nintenPNG from "@/stories/static/ninten.png";
import React, { useState } from "react";

// TODO: this could be cleaned up

const componentMap = new Map<string, React.ReactNode>([
  [
    "accordion",
    <Accordion key="accordion" collapsible>
      <Accordion.Item value="item-1">
        <Accordion.Trigger>What is an accordion?</Accordion.Trigger>
        <Accordion.Content>
          An accordion is a vertically stacked set of ...
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>,
  ],
  [
    "aspect-ratio",
    <Box key="aspect-ratio" style={{ maxWidth: "100px", width: "100%" }}>
      <AspectRatio ratio={1}>
        <Image
          alt="The swamp"
          src={swampJPG}
          style={{ height: "100%", objectFit: "cover", width: "100%" }}
        />
      </AspectRatio>
    </Box>,
  ],
  ["avatar", <Avatar key="avatar" alt="ninten" fallback="N" src={nintenPNG} />],
  ["badge", <Badge key="badge">Badge</Badge>],
  [
    "box",
    <Box
      key="box"
      style={{ border: "1px solid #036cdb", height: 50, width: 50 }}
    />,
  ],
  ["button", <Button key="button">Button</Button>],
  [
    "card",
    <Card key="card">
      <Heading as="h6">Ninten</Heading>
      <Text>He lives together with his mother, his sisters and his dog.</Text>
    </Card>,
  ],
  [
    "checkbox",
    <Form key="checkbox">
      <Form.Field name="compact">
        <Box align="center" display="flex" gap="2">
          <Form.Control asChild>
            <Checkbox />
          </Form.Control>
          <Form.Label>Compact</Form.Label>
        </Box>
      </Form.Field>
    </Form>,
  ],
  [
    "container",
    <Container
      key="container"
      style={{ border: "1px solid #036cdb", height: 50 }}
    />,
  ],
  [
    "dialog",
    <Dialog key="dialog">
      <Dialog.Trigger asChild>
        <Button>Open dialog</Button>
      </Dialog.Trigger>
      <Dialog.Content size="1">
        <Dialog.Header>
          <Dialog.Title>Title</Dialog.Title>
        </Dialog.Header>

        <Dialog.Body>
          <Dialog.Description>Description</Dialog.Description>
        </Dialog.Body>

        <Dialog.Footer>
          <Dialog.Close asChild>
            <Button>Cancel</Button>
          </Dialog.Close>

          <Button sentiment="brand" variant="solid">
            Submit
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>,
  ],
  [
    "dropdown-menu",
    <DropdownMenu key="dropdown-menu">
      <DropdownMenu.Trigger asChild>
        <Button variant="ghost">File</Button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content>
        <DropdownMenu.Item>
          New Tab <div>⌘+T</div>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          New Window <div>⌘+N</div>
        </DropdownMenu.Item>
        <DropdownMenu.Item disabled>
          New Private Window <div>⇧+⌘+N</div>
        </DropdownMenu.Item>

        <DropdownMenu.Separator />

        <DropdownMenu.Item>
          Save <div>⌘+S</div>
        </DropdownMenu.Item>
        <DropdownMenu.Item>
          Save as <div>⇧+⌘+S</div>
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>,
  ],
  [
    "form",
    <Form key="form">
      <Form.Field name="password">
        <Box align="baseline" display="flex" justify="between" gap="2">
          <Form.Label>Password</Form.Label>
          <Form.Message match="valueMissing">
            This field is required
          </Form.Message>
        </Box>
        <Form.Control asChild>
          <TextField required type="password" />
        </Form.Control>
      </Form.Field>
    </Form>,
  ],
  ["heading", <Heading key="heading">Heading</Heading>],
  [
    "icon-button",
    <IconButton key="icon-button" aria-label="Next">
      <svg
        width="15"
        height="15"
        viewBox="0 0 15 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
        ></path>
      </svg>
    </IconButton>,
  ],
  [
    "image",
    <Image
      key="image"
      alt="The swamp"
      src={swampJPG}
      style={{ height: "100%", objectFit: "cover", width: "100%" }}
    />,
  ],
  ["link", <Link key="link">Link</Link>],
  [
    "navigation-menu",
    <NavigationMenu key="navigation-menu">
      <NavigationMenu.List>
        <NavigationMenu.Link>Home</NavigationMenu.Link>
        <NavigationMenu.Link>Projects</NavigationMenu.Link>
        <NavigationMenu.Link active>Art</NavigationMenu.Link>
      </NavigationMenu.List>
    </NavigationMenu>,
  ],
  [
    "popover",
    <Popover key="popover">
      <Popover.Trigger asChild>
        <Button>Open popover</Button>
      </Popover.Trigger>

      <Popover.Content>
        <Box direction="column" display="flex" gap="2">
          <Text color="subtle">Your Name, Please</Text>
          <TextField placeholder="Ninten" />
        </Box>
      </Popover.Content>
    </Popover>,
  ],
  [
    "radio-group",
    <Form key="radio-group">
      <Form.Field name="default">
        <Form.Control asChild>
          <RadioGroup key="radio-group">
            <Box align="center" display="flex" gap="2">
              <RadioGroup.Item id="s1" value="system" />
              <Text asChild color="subtle" weight="medium">
                <label htmlFor="s1">System</label>
              </Text>
            </Box>
          </RadioGroup>
        </Form.Control>
      </Form.Field>
    </Form>,
  ],
  [
    "select",
    <Select key="select">
      <Select.Trigger>
        <Select.Value placeholder="Select an item" />
      </Select.Trigger>
      <Select.Content>
        <Select.Group>
          <Select.Label>Fruits</Select.Label>
          <Select.Item value="apple">Apple</Select.Item>
          <Select.Item value="banana">Banana</Select.Item>
          <Select.Item value="blueberry">Blueberry</Select.Item>
          <Select.Item value="grapes">Grapes</Select.Item>
          <Select.Item value="pineapple">Pineapple</Select.Item>
        </Select.Group>

        <Select.Separator />

        <Select.Group>
          <Select.Label>Vegetables</Select.Label>
          <Select.Item value="aubergine">Aubergine</Select.Item>
          <Select.Item value="broccoli">Broccoli</Select.Item>
          <Select.Item value="carrot" disabled>
            Carrot
          </Select.Item>
          <Select.Item value="courgette">Courgette</Select.Item>
          <Select.Item value="leek">Leek</Select.Item>
        </Select.Group>
      </Select.Content>
    </Select>,
  ],
  ["separator", <Separator key="separator" />],
  [
    "skeleton",
    <Skeleton key="skeleton">
      <Button>Skeleton</Button>
    </Skeleton>,
  ],
  ["spinner", <Spinner key="spinner" />],
  ["switch", <Switch key="switch" />],
  ["text-field", <TextField key="text-field" placeholder="Text field" />],
  ["text", <Text key="text">Text</Text>],
  [
    "tooltip",
    <Tooltip key="tooltip" content="Next" open>
      <IconButton aria-label="Next">
        <svg
          width="15"
          height="15"
          viewBox="0 0 15 15"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z"
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
          ></path>
        </svg>
      </IconButton>
    </Tooltip>,
  ],
] as const);

const componentNames: string[] = Array.from(componentMap.keys()).sort();

export const CatalogTemplate = () => {
  const [query, setQuery] = useState("");
  const componentsToDisplay = componentNames.filter((name) =>
    name.replaceAll("-", "").includes(query.toLowerCase()),
  );

  return (
    <Container>
      <TextField
        placeholder="Search by component name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        fullWidth
        size="3"
        leftSlot={
          <svg
            width="18"
            height="18"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            ></path>
          </svg>
        }
      />

      <Box
        columns={{ initial: "1", xs: "2", sm: "3" }}
        display="grid"
        columnGap="4"
        rowGap="6"
        style={{ marginTop: 20 }}
      >
        {componentsToDisplay.map((c) => (
          <CatalogCard key={c} componentName={c} />
        ))}
      </Box>

      {componentsToDisplay.length === 0 && (
        <Text>No components found for {query}</Text>
      )}
    </Container>
  );
};

const formatName = (componentName: string) => {
  return componentName
    .split("-")
    .map((part) => `${part.charAt(0).toUpperCase()}${part.substring(1)}`)
    .join("");
};

const CatalogCard = ({ componentName }: { componentName: string }) => {
  return (
    <Box direction="column" display="flex" gap="2" style={{ flex: 1 }}>
      <Card
        style={{
          display: "flex",
          height: 174,
          overflow: "auto",
        }}
      >
        <Box align="center" display="flex" justify="center" style={{ flex: 1 }}>
          {componentMap.get(componentName)}
        </Box>
      </Card>

      <Box>
        <Link
          href={`${window.location.origin}?path=/docs/components-${componentName.replaceAll("-", "")}`}
        >
          {formatName(componentName)}
        </Link>
      </Box>
    </Box>
  );
};
