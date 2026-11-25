import Blocks from "editorjs-blocks-react-renderer";
import { parseEditorData } from "../../../utility/utils/parseEditorData";

const EditorRenderer = ({ data }) => {
  return <Blocks data={parseEditorData(data)} />;
};

export default EditorRenderer;
