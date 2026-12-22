import { Box, Button, Divider, Stack } from "@mui/material";
import {
  DEFAULT_STATUS_CODE,
  EndpointConfig,
  type MockSchemaType,
} from "@mock-api-builder/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormContainer } from "react-hook-form-mui";
import { Link } from "react-router";
import EndpointFields from "../../../components/common/endpoint_fields";
import ResponseSchemaEditor from "../../../components/common/response_schema_editor";
import { createEndpoint, CreateEndpointError } from "../../../api/endpoint";
import { useToast } from "../../../hooks/toast";

const DEFAULT_RESPONSE_SCHEMA: MockSchemaType = {};

const Form = () => {
  const [responseSchema, setResponseSchema] = useState<MockSchemaType>(
    DEFAULT_RESPONSE_SCHEMA,
  );
  const [delay, setDelay] = useState(0);
  const [statusCode, setStatusCode] = useState(DEFAULT_STATUS_CODE);
  const toast = useToast();
  const queryClient = useQueryClient();

  const createEndpointMutation = useMutation({
    mutationFn: createEndpoint,
    meta: { skipGlobalErrorToast: true },
    onSuccess: (newEndpoint) => {
      // Refresh the dashboard's endpoint list so the new endpoint shows up
      // without relying on a refetch-on-remount.
      queryClient.invalidateQueries({ queryKey: ["endpoints"] });
      toast.success(
        `Endpoint ${newEndpoint.method} /${newEndpoint.path} created successfully!`,
      );
    },
    onError: (error) => {
      if (error instanceof CreateEndpointError) {
        if (error.status === 409) {
          toast.error("An endpoint with this method and path already exists.");
          return;
        }
        if (error.status === 400) {
          toast.error(
            "The endpoint configuration is invalid. Please check your inputs.",
          );
          return;
        }
      }
      toast.error("Failed to create endpoint. Please try again.");
    },
  });

  const handleCreate = (formData: {
    method: EndpointConfig["method"];
    path: EndpointConfig["path"];
  }) => {
    createEndpointMutation.mutate({
      method: formData.method,
      path: formData.path,
      statusCode,
      delay,
      responseSchema,
    });
  };

  return (
    <FormContainer
      defaultValues={{ method: "GET", path: "" }}
      onSuccess={handleCreate}
    >
      <EndpointFields
        statusCode={statusCode}
        onStatusCodeChange={setStatusCode}
        delay={delay}
        onDelayChange={setDelay}
      />

      <ResponseSchemaEditor
        value={responseSchema}
        onChange={setResponseSchema}
      />

      <Divider sx={{ my: 3 }} />

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
        }}
      >
        <Stack direction="row" spacing={2}>
          <Button component={Link} to="/dashboard">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            loading={createEndpointMutation.isPending}
          >
            Create endpoint
          </Button>
        </Stack>
      </Box>
    </FormContainer>
  );
};

export default Form;
