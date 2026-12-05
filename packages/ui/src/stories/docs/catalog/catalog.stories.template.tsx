import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/accordion";
import { AspectRatio } from "@/components/aspect-ratio";
import { Avatar } from "@/components/avatar";
import { Badge } from "@/components/badge";
import { Box } from "@/components/box";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Checkbox } from "@/components/checkbox";
import { Container } from "@/components/container";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/dropdown-menu";
import {
  Form,
  FormControl,
  FormField,
  FormLabel,
  FormMessage,
} from "@/components/form";
import { Heading } from "@/components/heading";
import { IconButton } from "@/components/icon-button";
import { Image } from "@/components/image";
import { Link } from "@/components/link";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/select";
import { Separator } from "@/components/separator";
import { Skeleton } from "@/components/skeleton";
import { Spinner } from "@/components/spinner";
import { Switch } from "@/components/switch";
import { Text } from "@/components/text";
import { TextField } from "@/components/text-field";
import { Tooltip } from "@/components/tooltip";
import React, { useState } from "react";
import swampJPG from "../../static/DSC00030.JPG";
import nintenPNG from "../../static/ninten.png";

// TODO: this could be cleaned up

const componentMap = new Map<string, React.ReactNode>([
  [
    "accordion",
    <Accordion key="accordion" collapsible type="single">
      <AccordionItem value="item-1">
        <AccordionTrigger>What is an accordion?</AccordionTrigger>
        <AccordionContent>
          An accordion is a vertically stacked set of ...
        </AccordionContent>
      </AccordionItem>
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
      style={{ border: "1px solid blue", height: 50, width: 50 }}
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
  ["checkbox", <Checkbox key="checkbox" />],
  [
    "container",
    <Container
      key="container"
      style={{ border: "1px solid blue", height: 50 }}
    />,
  ],
  [
    "dialog",
    <Dialog key="dialog">
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent size="1">
        <DialogHeader>
          <DialogTitle>Title</DialogTitle>
        </DialogHeader>

        <DialogBody>
          <DialogDescription>Description</DialogDescription>
        </DialogBody>

        <DialogFooter>
          <DialogClose asChild>
            <Button>Cancel</Button>
          </DialogClose>

          <Button sentiment="brand" variant="solid">
            Submit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>,
  ],
  [
    "dropdown-menu",
    <DropdownMenu key="dropdown-menu">
      <DropdownMenuTrigger asChild>
        <IconButton round>
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1.5 3C1.22386 3 1 3.22386 1 3.5C1 3.77614 1.22386 4 1.5 4H13.5C13.7761 4 14 3.77614 14 3.5C14 3.22386 13.7761 3 13.5 3H1.5ZM1 7.5C1 7.22386 1.22386 7 1.5 7H13.5C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5ZM1 11.5C1 11.2239 1.22386 11 1.5 11H13.5C13.7761 11 14 11.2239 14 11.5C14 11.7761 13.7761 12 13.5 12H1.5C1.22386 12 1 11.7761 1 11.5Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            ></path>
          </svg>
        </IconButton>
      </DropdownMenuTrigger>

      <DropdownMenuContent>
        <DropdownMenuItem>
          New Tab <div>⌘+T</div>
        </DropdownMenuItem>
        <DropdownMenuItem>
          New Window <div>⌘+N</div>
        </DropdownMenuItem>
        <DropdownMenuItem disabled>
          New Private Window <div>⇧+⌘+N</div>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem>
          Show Bookmarks <div>⌘+B</div>
        </DropdownMenuItem>
        <DropdownMenuItem>Show Full URLs</DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuLabel>People</DropdownMenuLabel>
        <DropdownMenuItem>Pedro Duarte</DropdownMenuItem>
        <DropdownMenuItem>Colm Tuite</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>,
  ],
  [
    "form",
    <Form key="form">
      <FormField name="password">
        <Box align="baseline" display="flex" justify="between" gap="2">
          <FormLabel>Password</FormLabel>
          <FormMessage match="valueMissing">This field is required</FormMessage>
        </Box>
        <FormControl asChild>
          <TextField required type="password" />
        </FormControl>
      </FormField>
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
    "popover",
    <Popover key="popover">
      <PopoverTrigger asChild>
        <Button>Open popover</Button>
      </PopoverTrigger>

      <PopoverContent>
        <Box direction="column" display="flex" gap="2">
          <Text color="subtle">Your Name, Please</Text>
          <TextField placeholder="Ninten" />
        </Box>
      </PopoverContent>
    </Popover>,
  ],
  [
    "select",
    <Select key="select">
      <SelectTrigger>
        <SelectValue placeholder="Select an item" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="blueberry">Blueberry</SelectItem>
          <SelectItem value="grapes">Grapes</SelectItem>
          <SelectItem value="pineapple">Pineapple</SelectItem>
        </SelectGroup>

        <SelectSeparator />

        <SelectGroup>
          <SelectLabel>Vegetables</SelectLabel>
          <SelectItem value="aubergine">Aubergine</SelectItem>
          <SelectItem value="broccoli">Broccoli</SelectItem>
          <SelectItem value="carrot" disabled>
            Carrot
          </SelectItem>
          <SelectItem value="courgette">Courgette</SelectItem>
          <SelectItem value="leek">Leek</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>,
  ],
  ["separator", <Separator key="separator" />],
  ["skeleton", <Skeleton key="skeleton" style={{ height: 50, width: 50 }} />],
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
      <Card style={{ display: "flex", height: 174 }}>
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
