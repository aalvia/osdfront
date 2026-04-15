import { TreeExpandedEvent } from "primereact/tree";
import { TreeNode } from "primereact/treenode";
import { useCallback, useRef, useState } from "react";
import { TreeComponentProps } from "shared-types"

const INITIAL_DATA = { '0': true, '0-0': true }

export const useTreeHook = (props: TreeComponentProps) => {

    const {
        data
    } = { ...props }

    const [nodes, setNodes] = useState<TreeNode[]>([]);
    const nodesRef = useRef<TreeNode[]>([])
    nodesRef.current = nodes

    const [expandedKeys, setExpandedKeys] = useState<any>(INITIAL_DATA);
    const expandedKeysRef = useRef<any>(INITIAL_DATA)
    expandedKeysRef.current = expandedKeys

    const onChangeToggle = useCallback((e: TreeExpandedEvent) => {
        setExpandedKeys(e.value)
    }, [])

    const mapToTreeNodes = (data: any, parentKey = ""): any[] => {
        if (!data || typeof data !== "object") return [];

        return Object.entries(data).map(([key, value], index) => {
            const nodeKey = `${parentKey}-${index}`;
            if (Array.isArray(value)) {
                return {
                    key: nodeKey,
                    label: key,
                    icon: "pi pi-folder",
                    children: value.map((item, idx) => ({
                        key: `${nodeKey}-${idx}`,
                        label: item.moduleName || item.reportName || key, // Nombre del módulo o reporte si existe
                        icon: item.icon ? `pi ${item.icon}` : "pi pi-file",
                        children: mapToTreeNodes(item, `${nodeKey}-${idx}`)
                    }))
                };
            }

            if (typeof value === "object") {
                return {
                    key: nodeKey,
                    label: key,
                    icon: "pi pi-folder",
                    children: mapToTreeNodes(value, nodeKey)
                };
            }

            return {
                key: nodeKey,
                label: `${key}: ${value}`,
                icon: "pi pi-file"
            };
        });
    };


    return {
        nodesRef,
        expandedKeysRef,
        onChangeToggle
    }
}